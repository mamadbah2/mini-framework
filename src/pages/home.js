import { router } from "../routing/router.js";
import { todoInput } from "../components/input.js";
import { Link } from "../components/link.js";
import { todoList } from "../components/list.js";
import { Page } from "../core/page.js";

const activeLink = new Link('Active', '/active', router);
const allLink = new Link('All', '/', router);
const completedLink = new Link('Completed', '/completed', router);
export const homePage = new Page([todoInput, todoList, allLink, activeLink,  completedLink]);