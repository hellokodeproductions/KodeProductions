export const postSchema = {
  name: "post",
  title: "Blog Article",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "author",
      title: "Author Name",
      type: "string",
      initialValue: "Muhammed Abdulla",
    },
    {
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
    },
    {
      name: "readTime",
      title: "Reading Time",
      type: "string",
      initialValue: "5 min read",
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Resort Marketing", value: "Resort Marketing" },
          { title: "Hospitality Production", value: "Hospitality Production" },
          { title: "Performance Marketing", value: "Performance Marketing" },
          { title: "Culinary & Cafe", value: "Culinary & Cafe" },
          { title: "Creative Strategy", value: "Creative Strategy" },
        ],
      },
    },
    {
      name: "excerpt",
      title: "Excerpt / Meta Description",
      type: "text",
      rows: 3,
      validation: (Rule: any) => Rule.required().max(200),
    },
    {
      name: "mainImage",
      title: "Main Image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "body",
      title: "Body Content",
      type: "array",
      of: [{ type: "block" }, { type: "image" }],
    },
  ],
};

export const projectSchema = {
  name: "project",
  title: "Case Study / Project",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
    },
    {
      name: "client",
      title: "Client / Property Name",
      type: "string",
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Resorts", value: "Resorts" },
          { title: "Hospitality", value: "Hospitality" },
          { title: "Cafes & Restaurants", value: "Cafes & Restaurants" },
          { title: "Property", value: "Property" },
          { title: "Commercial Production", value: "Commercial Production" },
          { title: "Branding", value: "Branding" },
        ],
      },
    },
    {
      name: "location",
      title: "Location",
      type: "string",
    },
    {
      name: "coverImage",
      title: "Cover Image",
      type: "image",
    },
    {
      name: "gallery",
      title: "Production Gallery",
      type: "array",
      of: [{ type: "image" }],
    },
    {
      name: "overview",
      title: "Project Overview",
      type: "text",
    },
    {
      name: "challenge",
      title: "Challenge",
      type: "text",
    },
    {
      name: "solution",
      title: "Solution & Execution",
      type: "text",
    },
    {
      name: "results",
      title: "Outcomes / Results",
      type: "text",
    },
  ],
};

export const serviceSchema = {
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    { name: "title", title: "Service Title", type: "string" },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
    { name: "code", title: "Code (e.g. 01)", type: "string" },
    { name: "subtitle", title: "Subtitle", type: "string" },
    { name: "tagline", title: "Tagline", type: "string" },
    { name: "shortDescription", title: "Short Description", type: "text" },
    { name: "deliverables", title: "Deliverables", type: "array", of: [{ type: "string" }] },
  ],
};

export const testimonialSchema = {
  name: "testimonial",
  title: "Client Review",
  type: "document",
  fields: [
    { name: "name", title: "Client Name", type: "string" },
    { name: "role", title: "Role / Designation", type: "string" },
    { name: "company", title: "Company / Property", type: "string" },
    { name: "quote", title: "Review Quote", type: "text" },
    { name: "rating", title: "Rating (1-5)", type: "number", initialValue: 5 },
    { name: "isVerified", title: "Verified Client", type: "boolean", initialValue: true },
  ],
};

export const teamMemberSchema = {
  name: "teamMember",
  title: "Team Member",
  type: "document",
  fields: [
    { name: "name", title: "Full Name", type: "string" },
    { name: "role", title: "Role / Title", type: "string" },
    { name: "bio", title: "Bio", type: "text" },
    { name: "image", title: "Portrait Photo", type: "image" },
  ],
};

export const schemaTypes = [
  postSchema,
  projectSchema,
  serviceSchema,
  testimonialSchema,
  teamMemberSchema,
];

