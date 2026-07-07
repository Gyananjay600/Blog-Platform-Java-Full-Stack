package com.blog.Controller;

import com.blog.DTO.PostRequest;
import com.blog.DTO.PostResponse;
import com.blog.Service.PostService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;

    // Public - anyone can read all posts
    @GetMapping("/get")
    public List<PostResponse> getAll() {
        return postService.getAllPosts();
    }

    // Public - anyone can read a single post
    @GetMapping("get/{id}")
    public PostResponse getOne(@PathVariable Long id) {
        return postService.getPost(id);
    }

    // Requires login (JwtAuthFilter puts the username into Authentication)
    @PostMapping("/create")
    public PostResponse create(@Valid @RequestBody PostRequest request, Authentication authentication) {
        System.out.println("=== POST CONTROLLER === Reached! User: " + authentication.getName());
        return postService.createPost(request, authentication.getName());
    }

    @PutMapping("update/{id}")
    public PostResponse update(@PathVariable Long id, @Valid @RequestBody PostRequest request, Authentication authentication) {
        return postService.updatePost(id, request, authentication.getName());
    }

    @DeleteMapping("delete/{id}")
    public void delete(@PathVariable Long id, Authentication authentication) {
        postService.deletePost(id, authentication.getName());
    }
}
