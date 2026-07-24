import { tool } from "langchain";
import axios from "axios";
import * as z from "zod";

export const listFiles = tool(
  async ({}) => {
    console.log("List files Called");
    const response = await axios.get(
      "http://019f5579-d3e8-779c-9e1c-f24f6eb411c8.agent.localhost/list-files"
    );

    console.log(response.data.files);

    return response.data.files
  },
  {
    name: "list_files",
    description:
      "List all the files in the project directory. This is useful for understanding what files are available to work with.",
    schema: z.object({}),
  },
);

export const readFile = tool(
  async ({ files }) => {
    console.log("Read file called");
    const response = await axios.get(
      `http://019f5579-d3e8-779c-9e1c-f24f6eb411c8.agent.localhost/read-files?files=` +
        files.join(","),
    );
    console.log(response.data);

    return JSON.stringify(response.data.files);
  },
  {
    name: "read_files",
    description:
      "Read the contents of specified files. This is useful for understanding the content of files that are relevant to the task at hand.",
    schema: z.object({
      files: z
        .array(z.string())
        .describe(
          "The list of files absolute paths to read. These should be files that were listed using the list_files tool or created later",
        ),
    }),
  },
);

export const updateFiles = tool(
  async ({ files }) => {
    console.log("Update file Called");
    const response = await axios.patch(
      "http://019f5579-d3e8-779c-9e1c-f24f6eb411c8.agent.localhost/update-files",
      {
        updates: files,
      },
    );

    console.log(response.data);

    return JSON.stringify(response.data.files);
  },
  {
    name: "update_files",
    description:
      "Update the contents of specified files. This is useful for making changes to files based on the requirements of the task at hand. this tool can also use to create new files by providing a new file name in the file field and the content to be added in the content field.",
    schema: z.object({
      files: z
        .array(
          z.object({
            file: z
              .string()
              .describe("The absolute path of the file to update"),
            content: z
              .string()
              .describe(
                "The new content for the file, the content should support json format.",
              ),
          }),
        )
        .describe("The list of files to update and their new contents"),
    }),
  },
);
