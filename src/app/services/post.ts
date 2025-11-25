import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Post } from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  postList: Post[] = [
    { id: '1', titre: 'Premier post',   contenu: 'détails premier post' },
    { id: '2', titre: 'Deuxième post',  contenu: 'détails deuxième post' },
    { id: '3', titre: 'Troisième post', contenu: 'détails troisième post' }
  ];

  constructor() { }

  // version locale pour exercice Partie I
  getPosts(): Observable<Post[]> {
    return of(this.postList);
  }

  // méthodes CRUD exemple (optionnel)
  createPost(p: Post) {
    this.postList.push(p);
  }
  updatePost(id: string, data: Partial<Post>) {
    const idx = this.postList.findIndex(x => x.id === id);
    if (idx >= 0) this.postList[idx] = { ...this.postList[idx], ...data };
  }
  deletePost(id: string) {
    this.postList = this.postList.filter(p => p.id !== id);
  }
}
