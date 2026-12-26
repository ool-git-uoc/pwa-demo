import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Photo } from '../../models/photo.interface';
import { Photos } from '../../services/photos';

@Component({
  imports: [RouterLink],
  selector: 'app-photos-list',
  styleUrl: './photos-list.scss',
  templateUrl: './photos-list.html',
})
export class PhotosList {
  photos = signal<Photo[]>([]);

  constructor(private photoService: Photos) {}

  ngOnInit(): void {
    this.photoService.getPhotos().subscribe((res) => this.photos.set(res.slice(0, 20)));
  }
}
