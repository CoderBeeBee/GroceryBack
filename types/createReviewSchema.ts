import z from "zod";


export const reviewSchema = z.object({
    productId:z.string(),
    author:z.string(),
    review:z.string().min(10).max(2000),
    rating:z.number().min(1).max(5)

})
export type reviewsSchemaType = z.infer<typeof reviewSchema>