const z =  require('zod');

const userSchema = z.object({
    id: z.string().uuid().optional(),
    email: z.string().email().unique(),
    name: z.string().min(2).max(100),
    age: z.number().min(0).optional()
});

const updateUserSchema = userSchema.partial().refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
});

module.exports = { userSchema, updateUserSchema };