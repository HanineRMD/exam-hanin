import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post';
import { Post } from '../../models/post';
import { PostItemComponent } from "../post-item/post-item";

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.html',
  imports: [PostItemComponent]
})
export class PostListComponent implements OnInit {
  posts: Post[] = [];

  constructor(private postService: PostService) { }

  ngOnInit(): void {
    this.postService.getPosts().subscribe(p => this.posts = p);
  }
}
