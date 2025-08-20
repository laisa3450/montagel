import { defineFeature } from "lovable";

export const FeedFeature = defineFeature({
  name: "Feed",
  actions: {
    viewPost: async ({ postId, userId }) => {
      // Logic to open post, view profile, like, comment, share, save, etc.
      return { postId, userId, status: "viewed" };
    },
    likePost: async ({ postId, userId }) => {
      return { postId, userId, status: "liked" };
    },
    commentPost: async ({ postId, userId, comment }) => {
      return { postId, userId, comment, status: "commented" };
    },
    sharePost: async ({ postId, userId, targetUserId }) => {
      return { postId, userId, targetUserId, status: "shared" };
    }
  }
});