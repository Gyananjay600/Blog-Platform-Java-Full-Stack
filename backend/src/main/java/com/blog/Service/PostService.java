package com.blog.Service;

import com.blog.DTO.PostRequest;
import com.blog.DTO.PostResponse;
import com.blog.Entity.Post;
import com.blog.Entity.User;
import com.blog.Repository.PostRepository;
import com.blog.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public List<PostResponse> getAllPosts() {
        return postRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public PostResponse getPost(Long id) {
        return toResponse(findPostOrThrow(id));
    }

    public PostResponse createPost(PostRequest request, String username) {
        User author = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Post post = new Post();
        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        post.setAuthor(author);

        return toResponse(postRepository.save(post));
    }

    public PostResponse updatePost(Long id, PostRequest request, String username) {
        Post post = findPostOrThrow(id);
        assertOwner(post, username);

        post.setTitle(request.getTitle());
        post.setContent(request.getContent());
        return toResponse(postRepository.save(post));
    }

    public void deletePost(Long id, String username) {
        Post post = findPostOrThrow(id);
        assertOwner(post, username);
        postRepository.delete(post);
    }

    private Post findPostOrThrow(Long id) {
        return postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found with id " + id));
    }

    private void assertOwner(Post post, String username) {
        if (!post.getAuthor().getUsername().equals(username)) {
            throw new RuntimeException("You can only edit or delete your own posts");
        }
    }

    private PostResponse toResponse(Post post) {
        return new PostResponse(
                post.getId(),
                post.getTitle(),
                post.getContent(),
                post.getAuthor().getUsername(),
                post.getCreatedAt()
        );
    }
}
