// Generated from the OhSpotted OpenAPI document. Do not edit by hand.

import type { EndpointEntry } from "./types.js";

export const MODE: "catalog" | "tools" = "tools";

export const CATALOG: readonly EndpointEntry[] = [
  {
    name: "add_target",
    title: "Follow a page",
    path: "/targets",
    methods: ["POST"],
    description:
      "Follow a page. Adds a LinkedIn profile, company page or job to the list. The first read happens shortly after, usually within minutes, and only takes the starting picture: signals are what changes after it, once a day. Needs the credits of one read (2 fo…",
    params: [
      {
        name: "url",
        type: "string",
        required: true,
        description:
          "The page's LinkedIn address, as copied from a browser (with or without https and www)",
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "get_target",
    title: "Get a page you follow",
    path: "/targets/{target_id}",
    methods: ["GET"],
    description: "Get a page you follow. One target, with its latest signal.",
    params: [
      {
        name: "target_id",
        type: "string",
        required: true,
        description: "id returned when the page was added",
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "get_usage",
    title: "Get your plan and credits",
    path: "/usage",
    methods: ["GET"],
    description:
      "Get your plan and credits. The plan, the credits left, how many pages are followed and how many the plan allows, and the credits the active pages use in 30 days. Everything here uses the account's own list and credits, like the app: each page followed is read once a…",
    params: [],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "get_signals",
    title: "Read what changed on all your pages",
    path: "/signals",
    methods: ["GET"],
    description:
      "Read what changed on all your pages. The signals found on every page of the list since each was added, newest first: the same as The Tea in the app.",
    params: [
      {
        name: "limit",
        type: "integer",
        required: false,
        description: "Signals returned, newest first",
        default: 50,
      },
      {
        name: "unread",
        type: "integer",
        required: false,
        description:
          "1 (or true) for the signals not seen yet only; 0 (the default) for all of them",
        default: 0,
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "list_target_signals",
    title: "Read what changed on a page",
    path: "/targets/{target_id}/signals",
    methods: ["GET"],
    description:
      "Read what changed on a page. The signals found on one page since the account added it, newest first. A signal is a change between two daily reads: nothing is found between them, and a change made and undone between two reads is never seen.",
    params: [
      {
        name: "target_id",
        type: "string",
        required: true,
        description: "id returned when the page was added",
      },
      {
        name: "limit",
        type: "integer",
        required: false,
        description: "Signals returned, newest first",
        default: 50,
      },
      {
        name: "unread",
        type: "integer",
        required: false,
        description:
          "1 (or true) for the signals not seen yet only; 0 (the default) for all of them",
        default: 0,
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "list_targets",
    title: "List the pages you follow",
    path: "/targets",
    methods: ["GET"],
    description:
      "List the pages you follow. The account's list, newest first, with each page's state and its latest signal. A target is a LinkedIn profile, company page or job followed by the account. Send url to find out whether one LinkedIn page is on the list.",
    params: [
      {
        name: "url",
        type: "string",
        required: false,
        description:
          "Only the target that follows this LinkedIn address (with or without https, www or tracking parameters): one item, or none when the page isn't on the list",
      },
      {
        name: "kind",
        type: "string",
        required: false,
        description: "Only this kind of page",
        enum: ["profile", "company", "job"],
      },
      {
        name: "page",
        type: "integer",
        required: false,
        description: "Page number",
        default: 1,
      },
      {
        name: "limit",
        type: "integer",
        required: false,
        description: "Targets per page",
        default: 50,
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "mark_signals_seen",
    title: "Mark everything as seen",
    path: "/signals/seen",
    methods: ["POST"],
    description:
      "Mark everything as seen. Marks every signal found so far as seen, on every page of the list. No body is needed. For one page, send seen: true to PATCH /targets/{id}.",
    params: [],
    hints: {
      readOnlyHint: false,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "remove_target",
    title: "Stop following a page",
    path: "/targets/{target_id}",
    methods: ["DELETE"],
    description:
      "Stop following a page. Takes the page off the list. Its signals are no longer shown to the account; nothing else changes for the people who follow it too.",
    params: [
      {
        name: "target_id",
        type: "string",
        required: true,
        description: "id returned when the page was added",
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "update_target",
    title: "Pause, resume, mute or mark a page as seen",
    path: "/targets/{target_id}",
    methods: ["PATCH"],
    description:
      "Pause, resume, mute or mark a page as seen. Send paused, muted and/or seen. A paused page isn't read and costs nothing; a muted page is still read and its signals are kept, but it isn't in the daily email. seen: true marks every signal found on the page so far as seen. A page paused…",
    params: [
      {
        name: "target_id",
        type: "string",
        required: true,
        description: "id returned when the page was added",
      },
      {
        name: "paused",
        type: "boolean",
        required: false,
        description: "true to pause, false to resume",
      },
      {
        name: "muted",
        type: "boolean",
        required: false,
        description: "true to leave it out of the email",
      },
      {
        name: "seen",
        type: "boolean",
        required: false,
        description: "true to mark its signals as seen; false is refused",
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
];
