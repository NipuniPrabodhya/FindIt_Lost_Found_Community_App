
import React, { useState } from 'react';

import type { User } from './api';

import CommunityScreen from './lostFound/CommunityScreen';
import CreatePostScreen from './lostFound/CreatePostScreen';
import PostDetailsScreen from './lostFound/PostDetailsScreen';
import PostPublishedScreen from './lostFound/PostPublishedScreen';

import type { LostFoundPost } from './lostFound/lostFoundApi';

type FindItAppProps = {
  user: User | null;
  onProfile: () => void;
  onWelcome: () => void;
  onNotifications: () => void;
};

type Page =
  | 'community'
  | 'createPost'
  | 'postPublished'
  | 'postDetails';

export default function FindItApp({
  user,
  onProfile,
  onWelcome,
  onNotifications,
}: FindItAppProps) {

  const [page, setPage] = useState<Page>('community');

  const [publishedPost, setPublishedPost] =
    useState<LostFoundPost | null>(null);

  const [selectedPostId, setSelectedPostId] =
    useState<string | null>(null);

  function goToCommunity() {
    setPage('community');
  }

  function openCreatePost() {
    if (!user) {
      onProfile();
      return;
    }

    setPage('createPost');
  }

  function openPost(postId: string) {
    setSelectedPostId(postId);
    setPage('postDetails');
  }

  // Create Lost or Found Post

  if (page === 'createPost') {
    return (
      <CreatePostScreen
        onBack={goToCommunity}
        onPublished={(post) => {
          setPublishedPost(post);
          setPage('postPublished');
        }}
        onNotifications={onNotifications}
      />
    );
  }

  // Post Published Confirmation

  if (page === 'postPublished') {
    return (
      <PostPublishedScreen
        post={publishedPost}
        onBack={goToCommunity}
        onViewPost={() => {
          if (publishedPost) {
            openPost(publishedPost.id);
          }
        }}
        onBackToCommunity={goToCommunity}
      />
    );
  }

  // Lost or Found Post Details

  if (page === 'postDetails') {
    return (
      <PostDetailsScreen
        postId={selectedPostId}
        user={user}
        onBack={goToCommunity}
        onNotifications={onNotifications}
        onProfile={onProfile}
        onDeleted={() => {
          setSelectedPostId(null);
          setPublishedPost(null);
          goToCommunity();
        }}
      />
    );
  }

  // Main Lost & Found Community

  return (
    <CommunityScreen
      onBack={onWelcome}
      onCreatePost={openCreatePost}
      onOpenPost={openPost}
      onHome={goToCommunity}
      onProfile={onProfile}
      onNotifications={onNotifications}
    />
  );
}
