import { Component,inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { SeriesService } from '../../services/series.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class New {
seriesService = inject(SeriesService);
  router = inject(Router);

  // Definimos el modelo del formulario con sus validaciones (Punto 6)
  serieForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    channel: new FormControl('', [Validators.required]),
    rating: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(10)])
  });

  // Método para enviar los datos (Punto 7)
  onSubmit() {
    if (this.serieForm.valid) {
      this.seriesService.create(this.serieForm.value).subscribe((response) => {
        // La API devuelve un objeto con el ID creado
        alert(`Serie creada correctamente. ID: ${response.id}`);
        
        // Redirigir a home tras el éxito
        this.router.navigate(['/home']);
      });
    }
  }
}

