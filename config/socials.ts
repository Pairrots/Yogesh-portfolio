import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: "@yogeshdombale",
    icon: Icons.gitHub,
    link: "https://github.com/Pairrots",
  },
  {
    name: "LinkedIn",
    username: "Yogesh Dombale",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/yogesh-dombale-7b94b7298",
  },
  {
    name: "Twitter",
    username: "@yogeshdombale",
    icon: Icons.twitter,
    link: "https://twitter.com/yogeshdombale",
  },
  {
    name: "Gmail",
    username: "yogesh.dombale02",
    icon: Icons.gmail,
    link: "mailto:dombaleyogesh6@gmail.com",
  },
];
