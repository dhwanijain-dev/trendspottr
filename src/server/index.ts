import express from "express";
import {
  InitResponse,
  IncrementResponse,
  DecrementResponse,
} from "../shared/types/api";
import {
  redis,
  reddit,
  createServer,
  context,
  getServerPort,
  
} from "@devvit/web/server";
import { createPost } from "./core/post";
import fetch from "node-fetch";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text());

const router = express.Router();

/* ---------------------- DEVVIT API ROUTES ---------------------- */

router.get<
  { postId: string },
  InitResponse | { status: string; message: string }
>("/api/init", async (_req, res): Promise<void> => {
  const { postId } = context;

  if (!postId) {
    res.status(400).json({
      status: "error",
      message: "postId is required but missing from context",
    });
    return;
  }

  try {
    const [count, username] = await Promise.all([
      redis.get("count"),
      reddit.getCurrentUsername(),
    ]);

    res.json({
      type: "init",
      postId: postId,
      count: count ? parseInt(count) : 0,
      username: username ?? "anonymous",
    });
  } catch (error) {
    let errorMessage = "Unknown error during initialization";
    if (error instanceof Error) {
      errorMessage = `Initialization failed: ${error.message}`;
    }
    res.status(400).json({ status: "error", message: errorMessage });
  }
});

router.post<
  { postId: string },
  IncrementResponse | { status: string; message: string },
  unknown
>("/api/increment", async (_req, res): Promise<void> => {
  const { postId } = context;
  if (!postId) {
    res.status(400).json({
      status: "error",
      message: "postId is required",
    });
    return;
  }

  res.json({
    count: await redis.incrBy("count", 1),
    postId,
    type: "increment",
  });
});

router.post<
  { postId: string },
  DecrementResponse | { status: string; message: string },
  unknown
>("/api/decrement", async (_req, res): Promise<void> => {
  const { postId } = context;
  if (!postId) {
    res.status(400).json({
      status: "error",
      message: "postId is required",
    });
    return;
  }

  res.json({
    count: await redis.incrBy("count", -1),
    postId,
    type: "decrement",
  });
});

router.post("/internal/on-app-install", async (_req, res): Promise<void> => {
  try {
    const post = await createPost();

    res.json({
      status: "success",
      message: `Post created in subreddit ${context.subredditName} with id ${post.id}`,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: "Failed to create post",
    });
  }
});

router.post("/internal/menu/post-create", async (_req, res): Promise<void> => {
  try {
    const post = await createPost();

    res.json({
      navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}`,
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: "Failed to create post",
    });
  }
});

/* ---------------------- REDDIT API INTEGRATION ---------------------- */

// Replace with your credentials
const CLIENT_ID = "q6mhcaZ2GAUwDV9yjlSrRQ";
const CLIENT_SECRET = "NeZZSa7KFamRW6-csbD6aMklYbCLXQ";
const USER_AGENT = "web:trendspottr:1.0 (by /u/No_Author6912)";

interface SubredditInfo {
  name: string;
  description: string;
  members: number;
}

// Get OAuth token
async function getToken(): Promise<string> {
  const credentials = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString(
    "base64"
  );

  const response = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
      "User-Agent": USER_AGENT,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  const data = (await response.json()) as { access_token: string };
  return data.access_token;
}

// Fetch subreddit info
async function getSubredditData(
  subreddit: string,
  token: string
): Promise<SubredditInfo> {
  const url = `https://oauth.reddit.com/r/${subreddit}/about`;
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      "User-Agent": USER_AGENT,
    },
  });

  const data = await response.json() as {
    data: {
      display_name: string;
      public_description: string;
      subscribers: number;
    };
  };

  return {
    name: data.data.display_name,
    description: data.data.public_description,
    members: data.data.subscribers,
  };
}

// New endpoint: fetch gaming subreddit stats
router.get("/api/subreddits", async (_req, res): Promise<void> => {
  try {
    const subreddits: string[] = [
      "gaming",
      "pcgaming",
      "Games",
      "truegaming",
      "patientgamers",
      "indiegames",
      "lowendgaming",
      "VALORANT",
      "leagueoflegends",
    ];

    const token = await getToken();

    const results: SubredditInfo[] = [];
    for (const sub of subreddits) {
      const data = await getSubredditData(sub, token);
      results.push(data);
    }

    res.json(results);
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error instanceof Error ? error.message : "Failed to fetch subs",
    });
  }
});

router.post("/api/share-score", async (req, res): Promise<void> => {
  const { score } = req.body;

  if (!score) {
    res.status(400).json({ status: "error", message: "Score is required" });
    return;
  }

  try {
    const post = await context.reddit.posts.submit({
      title: `🔥 I scored ${score} on Trendspottr!`,
      text: "Think you can beat my streak? Play now in this Reddit game!",
      subredditName: context.subredditName ?? "Trendspottr", // fallback if no context
    });

    res.json({
      status: "success",
      message: "Score shared successfully",
      postUrl: `https://reddit.com${post.permalink}`,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error instanceof Error ? error.message : "Failed to share score",
    });
  }
});


/* ---------------------- SERVER ---------------------- */

app.use(router);

const port = getServerPort();
const server = createServer(app);
server.on("error", (err) => console.error(`server error; ${err.stack}`));
server.listen(port);
