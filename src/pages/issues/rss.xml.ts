import rss from "@astrojs/rss";
import MarkdownIt from "markdown-it";
import { description, getIssues, name } from "../../newsletter";

const parser = new MarkdownIt();

export const GET = async () => {
  const sortedIssues = await getIssues();

  return rss({
    title: name,
    description,
    site: "https://ioscinewsletter.com",
    items: sortedIssues.map((issue) => ({
      title: `${name} - Issue #${issue.data.number}`,
      link: `/issues/${issue.data.number}`,
      content: removeJSX(parser.render(issue.body)),
      pubDate: issue.data.date,
    })),
    customData: `<language>en-us</language>`,
  });
};

const removeJSX = (html: string) => {
  return html
    .replace(/<p>import\s(Title|NewsletterSponsorSlot.*)(\n|.)*?<\/p>/gm, "")
    .replace(/<p>&lt;(NewsletterSponsorSlot|Title)(\n|.)*?\/&gt;<\/p>/gm, "");
};
