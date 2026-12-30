"use client";

import { Button } from "./ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useCreateArticle, useEditArticle } from "@/hooks/useCreatedArticles";
import dynamic from "next/dynamic";
import { useFieldArray } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Command, CommandInput, CommandItem } from "./ui/command";
import { Input } from "./ui/input";
import { Form } from "@/components/ui/form";
import { Controller } from "react-hook-form";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { useUsers } from "@/hooks/useUsers";
import { User } from "@/lib/types/users";
import z from "zod";
import { useArticle } from "@/hooks/useArticle";
import { Article } from "@/lib/types/article";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { fa } from "@faker-js/faker";

const EditorComponent = dynamic(() => import("./TextEditor/SlateEditor"), {
  ssr: false,
});

export const imageSchema = z.object({
  file: z.union([z.instanceof(File), z.string().url()]),
  title: z.string().min(1, "Title required"),
});

export const contributorSchema = z.object({
  name: z.string(),
  title: z.string(),
});

const formSchema = z.object({
  title: z
    .string()
    .min(1, { message: "Title must be at least 2 characters." })
    .max(250, {
      message: "TItle must be less than 250 characters.",
    }),
  image: z.union([
    z
      .custom<File>((file) => file instanceof File, "Image is required")
      .nullable(),
    z.string(),
  ]),
  imageTitle: z
    .string()
    .min(2, { message: "Image title must be at least 2 characters" }),
  category: z.string(),
  imageCredit: z
    .string()
    .min(1, { message: "Image credit must be at least 2 characters." })
    .max(250, { message: "Image credit must be less than 250 characters." }),
  story: z
    .string()
    .transform((value) => {
      if (!value || value.trim() === "") {
        return JSON.stringify([{ type: "p", children: [{ text: "" }] }]);
      }
      return value;
    })
    .refine(
      (value) => {
        try {
          const parsed = JSON.parse(value);
          return Array.isArray(parsed);
        } catch {
          return false;
        }
      },
      { message: "Invalid content format" },
    ),
  subCategory: z.string(),
  minRead: z.string(),
  tags: z.array(z.string()).nonempty(),
  images: z.array(imageSchema).optional(),
  authors: z.array(z.string()).min(1, "Select at least one author"),
  contributors: z.array(contributorSchema),
  isOwner: z.boolean(),
});

export type ArticleFormData = z.infer<typeof formSchema>;

const ArticleDialogContent = ({
  user,
  openEdit,
  articleId,
  setOpenEdit,
  setOpen,
}: {
  user: User;
  openEdit?: boolean;
  articleId?: number;
  setOpenEdit: Dispatch<SetStateAction<boolean>>;
  setOpen?: Dispatch<SetStateAction<boolean>>;
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputTagRef = useRef<HTMLInputElement | null>(null);
  const { data: users, isLoading } = useUsers();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [inputTagValue, setInputTagValue] = useState("");
  const [imagesPreview, setImagesPreview] = useState<string[]>([]);

  const { data } = useArticle(articleId !== undefined ? String(articleId) : "");

  const { mutate } = useCreateArticle(user?.id);
  const { mutate: mutateEditArticle } = useEditArticle();

  const form = useForm<ArticleFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      image: undefined,
      imageTitle: "",
      category: "",
      imageCredit: "",
      story: "",
      tags: [],
      images: [],
      minRead: "",
      subCategory: "",
      authors: [],
      contributors: [],
      isOwner: false,
    },
  });

  const {
    fields: contributorFields,
    append: appendContributor,
    remove: removeContributor,
  } = useFieldArray({
    control: form.control,
    name: "contributors",
  });

  const convertDbImages = (urls: string[], titles: string[]) => {
    return urls.map((url, i) => ({
      file: url,
      title: titles?.[i] || "",
    }));
  };

  useEffect(() => {
    if (openEdit && data?.article[0]) {
      const article: Article = data.article[0];

      const dbImages = convertDbImages(article.images, article.imagesTitle);

      form.reset({
        ...article,
        images: dbImages,
      });
      setImagePreview(article?.image);
      setTags(article?.tags);
    } else {
      form.reset({
        title: "",
        image: "",
        category: "",
        authors: [],
        imageCredit: "",
        imageTitle: "",
        story: "",
        tags: [],
        images: [],
        contributors: [],
        isOwner: false,
      });
    }
  }, [openEdit, data, form]);

  const removeImagePreview = () => {
    form.setValue("image", null);
    setImagePreview(null);
  };

  const categories = [
    "politics",
    "sports",
    "entertainment",
    "business",
    "technology",
    "culture",
    "science",
  ];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const file = e.target.files?.[0];
    if (file) {
      form.setValue("image", file, { shouldValidate: true });
      setImagePreview(URL.createObjectURL(file));
    }
    e.target.value = "";
  };

  const addTag = () => {
    if (inputTagValue.trim() && !tags.includes(inputTagValue.trim())) {
      const newTags = [...tags, inputTagValue.trim()];
      setTags(newTags);
      form.setValue("tags", newTags);
    }
    setInputTagValue("");
  };

  const removeTag = (tagToRemove: string) => {
    const newTags = tags.filter((t) => t !== tagToRemove);
    setTags(newTags);
    form.setValue("tags", newTags);
  };

  const handleImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const fileArray = Array.from(e.target.files);
    fileArray.forEach((file) => append({ file, title: "" }));

    e.target.value = "";
  };

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "images",
  });

  const onSubmit = async (
    values: z.infer<typeof formSchema>,
    isDraft: boolean,
  ) => {
    console.log(values);
    setIsSubmitting(true);
    const formData = new FormData();

    if (values.image && values.image instanceof File) {
      formData.append("image", values?.image);
    }

    values?.images?.forEach((file) => {
      if (file.file instanceof File) {
        formData.append("images", file.file);
      }
    });

    try {
      const responseUpload = await fetch(`/api/uploadImages`, {
        method: "POST",
        body: formData,
      });
      if (!responseUpload.ok) {
        throw new Error("Upload failed");
      }

      const resultUploads = await responseUpload.json();

      if (resultUploads) {
        if (imagePreview?.startsWith("https")) {
          const images = resultUploads;

          const imagesUrl: string[] = [];

          for (let i = 0; i < images.length; i++) {
            imagesUrl.push(images[i].result.variants[1]);
          }

          values?.images?.forEach((image) => {
            if (!(image.file instanceof File)) {
              imagesUrl.push(image.file);
            }
          });

          const imagesTitle: string[] = [];

          values?.images?.forEach((image) => imagesTitle.push(image.title));

          if (!openEdit) {
            const {
              title,
              image,
              imageTitle,
              tags,
              authors,
              story,
              category,
              imageCredit,
              minRead,
              subCategory,
              contributors,
              isOwner,
            } = values;

            const article = {
              title,
              category,
              tags,
              authors,
              story,
              image,
              imageTitle,
              images: imagesUrl,
              isDraft,
              imagesTitle,
              imageCredit,
              minRead,
              subCategory,
              contributors,
              isOwner,
            };

            mutate(article as Article);

            form.reset({
              title: "",
              image: undefined,
              category: "",
              authors: [],
              imageTitle: "",
              story: "",
              tags: [],
              images: [],
              imageCredit: "",
              subCategory: "",
              minRead: "",
              contributors: [],
              isOwner,
            });

            setIsSubmitting(false);
            setOpenEdit(false);
          } else {
            const {
              title,
              imageTitle,
              category,
              tags,
              authors,
              image,
              story,
              imageCredit,
              subCategory,
              minRead,
              contributors,
              isOwner,
            } = values;

            const article = {
              title,
              category,
              tags,
              authors,
              story: story,
              image: image,
              imageTitle,
              images: imagesUrl,
              isDraft,
              imagesTitle,
              articleId,
              imageCredit,
              minRead,
              subCategory,
              contributors,
              isOwner,
            };

            mutateEditArticle(article as Article);
            setIsSubmitting(false);
            setOpenEdit(false);
          }
        } else {
          const image = resultUploads[0].result.variants[0];

          const images = resultUploads.slice(1);

          const imagesUrl: string[] = [];

          for (let i = 0; i < images.length; i++) {
            imagesUrl.push(images[i].result.variants[0]);
          }

          values?.images?.forEach((image) => {
            if (!(image.file instanceof File)) {
              imagesUrl.push(image.file);
            }
          });

          const imagesTitle: string[] = [];

          values?.images?.forEach((image) => imagesTitle.push(image.title));

          if (!openEdit) {
            const {
              title,
              imageTitle,
              category,
              tags,
              authors,
              story,
              imageCredit,
              subCategory,
              minRead,
              contributors,
              isOwner,
            } = values;

            const article = {
              title,
              category,
              tags,
              authors,
              story: story,
              image: image,
              imageTitle,
              images: imagesUrl,
              isDraft,
              imagesTitle,
              imageCredit,
              minRead,
              subCategory,
              contributors,
              isOwner,
            };

            mutate(article);
            form.reset({
              title: "",
              image: "",
              category: "",
              authors: [],
              imageTitle: "",
              story: "",
              tags: [],
              images: [],
              subCategory,
              minRead,
              contributors: [],
              isOwner: false,
            });

            setIsSubmitting(false);
            setOpen?.(false);
          } else {
            const {
              title,
              imageTitle,
              category,
              tags,
              authors,
              story,
              imageCredit,
              subCategory,
              minRead,
              contributors,
              isOwner,
            } = values;

            const article = {
              title,
              category,
              tags,
              authors,
              story: story,
              image: image,
              imageTitle,
              images: imagesUrl,
              isDraft,
              imagesTitle,
              articleId,
              imageCredit,
              minRead,
              subCategory,
              contributors,
              isOwner,
            };

            mutateEditArticle(article);
            setIsSubmitting(false);
            setOpenEdit(false);
          }
        }
      }
    } catch (error) {
      console.log(error);
      setIsSubmitting(false);
      setOpenEdit(false);
      setOpen?.(false);
    } finally {
      setIsSubmitting(false);
      setOpen?.(false);
      setOpenEdit(false);
    }
  };

  return (
    <DialogContent
      role="dialog"
      aria-describedby={undefined}
      onOpenAutoFocus={(e) => {
        e.preventDefault();
        document.getElementById("title-input")?.focus();
      }}
      className="overflow-y-scroll h-160 z-999 w-[90%]"
    >
      <DialogHeader>
        <DialogTitle>Create article</DialogTitle>
      </DialogHeader>
      <Form {...form}>
        <form className="space-y-6">
          <div className="grid gap-4" autoFocus>
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title:</FormLabel>
                  <FormControl>
                    <Input
                      id="title-input"
                      {...form.register("title")}
                      placeholder="Title"
                      {...field}
                      className="w-full truncate"
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormMessage />
            <FormField
              control={form.control}
              name="image"
              render={() => (
                <FormItem>
                  <FormLabel>Image:</FormLabel>
                  {!imagePreview ? (
                    <FormControl>
                      <Input
                        {...form.register("image")}
                        accept="image/*"
                        onChange={handleImageChange}
                        type="file"
                      />
                    </FormControl>
                  ) : (
                    <div className="w-50 mt-3 relative h-40">
                      <FormControl>
                        <Input
                          {...form.register("image")}
                          accept="image/*"
                          onChange={handleImageChange}
                          type="file"
                        />
                      </FormControl>
                      <Image
                        src={imagePreview}
                        alt="image preview"
                        fill
                        className="object-cover rounded-xl"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <Button
                        variant="secondary"
                        onClick={removeImagePreview}
                        className="text-xl cursor-pointer w-5 h-5 p-4 flex items-center justify-center font-bold  absolute right-2 top-2 rounded-full shadow"
                      >
                        X
                      </Button>
                    </div>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image title:</FormLabel>
                  <FormControl>
                    <Input
                      {...form.register("imageTitle")}
                      placeholder="Image title"
                      {...field}
                      className="w-full truncate"
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cateogory:</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    {...form.register("category")}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a cateogory" />
                    </SelectTrigger>
                    <SelectContent className="z-999">
                      <SelectGroup>
                        <SelectLabel>Categories</SelectLabel>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="subCategory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sub Category:</FormLabel>
                  <FormControl>
                    <Input
                      id="sub_category-input"
                      {...form.register("title")}
                      placeholder="Sub Category eg. economy"
                      {...field}
                      className="w-full truncate"
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="minRead"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Minutes it takes to read:</FormLabel>
                  <FormControl>
                    <Input
                      id="min_read-input"
                      {...form.register("title")}
                      placeholder="minutes eg 5"
                      {...field}
                      className="w-full truncate"
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageCredit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image Credit:</FormLabel>
                  <FormControl>
                    <Input {...form.register("imageCredit")} {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            {/* ========== Text Editor ========= */}
            <Controller
              control={form.control}
              name="story"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Story:</FormLabel>
                  <EditorComponent
                    value={field.value}
                    setValue={form.setValue}
                  />
                </FormItem>
              )}
            />

            <Controller
              control={form.control}
              name="isOwner"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Are you the owner?</FormLabel>
                  <RadioGroup
                    value={field.value ? "true" : "false"}
                    onValueChange={(val) => field.onChange(val === "true")}
                    className="curcor-pointer flex flex-col gap-6"
                  >
                    <FormItem className="flex">
                      <FormControl className="">
                        <RadioGroupItem value="true" />
                      </FormControl>
                      <FormLabel className="font-normal text-md">Yes</FormLabel>
                    </FormItem>

                    <FormItem className="flex">
                      <FormControl>
                        <RadioGroupItem value="false" />
                      </FormControl>
                      <FormLabel className="font-normal text-md">No</FormLabel>
                    </FormItem>
                  </RadioGroup>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormItem className="mt-4">
              <FormLabel>Tags:</FormLabel>
              <Input
                {...form.register("tags")}
                value={inputTagValue}
                placeholder="Press enter button to add tag"
                ref={inputTagRef}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag();
                  }
                }}
                onChange={(e) => setInputTagValue(e.target.value)}
              />
              <div className="mt-2 flex gap-2">
                {tags?.map((tag: string, idx: number) => (
                  <Button key={idx} variant="outline">
                    {tag}
                    <span
                      onClick={() => removeTag(tag)}
                      aria-label={`Remove ${tag}`}
                    >
                      x
                    </span>
                  </Button>
                ))}
              </div>
            </FormItem>

            {/* IMAGES TITLE SECTION */}
            <FormItem>
              <FormLabel>Images:</FormLabel>
              <Input
                type="file"
                accept="images/*"
                multiple
                onChange={handleImagesChange}
              />
              <div className="">
                {fields.map((field, index) => {
                  const file = form.watch(`images.${index}.file`);
                  let preview: string | null = null;

                  if (file instanceof File) {
                    preview = URL.createObjectURL(file);
                  } else if (typeof file === "string") {
                    preview = file;
                  }

                  const fallbackPreview =
                    !preview &&
                    imagesPreview?.[index] &&
                    imagesPreview[index].trim() !== ""
                      ? imagesPreview[index]
                      : null;

                  const finalPreview = preview || fallbackPreview;

                  return (
                    <div className="pb-4" key={field.id}>
                      {preview ? (
                        <div className="relative w-[70%]">
                          <Image
                            key={index}
                            src={preview}
                            alt="Preview"
                            width={240}
                            height={240}
                            className="object-cover rounded-lg w-full h-full"
                          />

                          <Button
                            variant="secondary"
                            className="text-lg cursor-pointer w-4 h-4 p-4 flex items-center 
                            justify-center font-bold  absolute right-2 top-2 rounded-full shadow"
                            onClick={() => remove(index)}
                          >
                            X
                          </Button>
                        </div>
                      ) : (
                        finalPreview && (
                          <div className="relative w-[70%]">
                            <Image
                              src={finalPreview}
                              alt="Preview"
                              width={240}
                              height={240}
                              className="object-cover rounded-lg w-full h-full"
                            />
                            <Button
                              variant="secondary"
                              className="absolute right-2 top-2 w-6 h-6 p-1"
                              onClick={() => remove(index)}
                            >
                              X
                            </Button>
                          </div>
                        )
                      )}
                      <FormField
                        control={form.control}
                        name={`images.${index}.title`}
                        render={({ field }) => (
                          <FormItem className="pt-2">
                            <FormLabel>Title for Image {index + 1}</FormLabel>
                            <FormControl>
                              <Input
                                placeholder={`Enter image title ${index + 1}`}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  );
                })}
              </div>
            </FormItem>

            {/* Authors */}
            <Controller
              name="authors"
              control={form.control}
              render={({ field }) => (
                <Command>
                  <CommandInput placeholder="Select authors" />
                  {users?.map((user: User) => (
                    <CommandItem
                      key={user?.id}
                      onSelect={() => {
                        const newSelection = field?.value?.includes(user.id)
                          ? field.value.filter((a) => a !== user.id)
                          : [...field.value, user.id];
                        field.onChange(newSelection);
                      }}
                    >
                      <Image
                        src={user?.image as string}
                        alt={`${user?.name} Profile`}
                        height={100}
                        width={100}
                        className="h-8 w-8 rounded-2xl object-cover cursor-pointer"
                      />
                      <span className="cursor-pointer">{user?.name}</span>
                      {field?.value?.includes(user?.id) && (
                        <span className="cursor-pointer">✅</span>
                      )}
                    </CommandItem>
                  ))}
                </Command>
              )}
            />

            {/* Contributors Section */}
            <div className="mt-2">
              <div className="flex flex-col items-start gap-4">
                <div className="flex flex-col items-start gap-4">
                  <h3 className="text-lg font-semibold">
                    Article Contributors
                  </h3>
                  <p>Add other people ho contributed to this article.</p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => appendContributor({ name: "", title: "" })}
                >
                  + Add Contributor
                </Button>
              </div>
              {contributorFields.length === 0 && (
                <div className="rounded-lg border border-dashed p-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    No additional contributors added.
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Your primary author will appear automatically.
                  </p>
                </div>
              )}

              {contributorFields.map((field, index) => (
                <div key={field.id} className="mt-4">
                  <div className="flex flex-col items-start gap-2">
                    <h4 className="text-lg font-medium">
                      Contributor {index + 1}
                    </h4>
                  </div>

                  <FormField
                    control={form.control}
                    name={`contributors.${index}.name`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="mt-4">Full Name</FormLabel>
                        <FormControl>
                          <Input
                            className="mt-2"
                            placeholder="e.g. John Doe"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`contributors.${index}.title`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="mt-4 font-semibold">
                          Professional Title (If person owns tha article, just
                          write owner)
                        </FormLabel>
                        <FormControl className="mt-2">
                          <Input placeholder="e.g. Senior Editor" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-red-700 font-semibold text-lg mt-2 hover:text-red-600 cursor-pointer"
                    onClick={() => removeContributor(index)}
                  >
                    Remove contributor {index + 1}
                  </Button>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              disabled={isSubmitting}
              onClick={form.handleSubmit((v) => onSubmit(v, true))}
            >
              Save Draft
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              onClick={form.handleSubmit((v) => onSubmit(v, false))}
            >
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
};

export default ArticleDialogContent;
