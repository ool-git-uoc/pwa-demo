import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Photo } from '../../models/photo.interface';
import { Photos } from '../../services/photos';

@Component({
  imports: [RouterLink],
  selector: 'app-photos-detail',
  styleUrl: './photos-detail.scss',
  templateUrl: './photos-detail.html',
})
export class PhotosDetail {
  photoDetail = signal<Photo>({
    id: '',
    author: '',
    width: 0,
    height: 0,
    url: '',
    download_url: '',
  });

  constructor(
    private photoService: Photos,

    // Para leer parámetros de la url.
    private activatedRoute: ActivatedRoute,
    // Para redireccionar a una vista determinada si no tenemos un identificador válido.
    private router: Router,
  ) {}

  ngOnInit(): void {
    const identifier = this.activatedRoute.snapshot.paramMap.get('id');

    console.log('Identifier --> ', identifier);

    if (identifier) {
      this.photoService.getPhotosById(identifier).subscribe((img) => {
        if (!img) {
          this.router.navigateByUrl('/');
        }

        this.photoDetail.set(img);

        console.log('photoDetail --> ', this.photoDetail());
      });
    }
  }
}
