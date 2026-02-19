import { ChangeDetectorRef, Component , OnInit, inject} from '@angular/core';
import { SeriesService } from '../../services/series.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  // 1. Inyectamos el servicio
  private seriesService = inject(SeriesService);
  
  // 2. Inyectamos el detector de cambios (Ojo, es cdr)
  private cdr = inject(ChangeDetectorRef);
  
  listaSeries: any[] = []; 

  ngOnInit() {
    this.seriesService.getAll().subscribe({
      next: (response) => {
        // Guardamos los datos
        if (Array.isArray(response)) {
          this.listaSeries = response;
        } else if (response && response.results) {
          this.listaSeries = response.results;
        }
        
        // 3. Forzamos el refresco usando cdr
        this.cdr.detectChanges(); 
      },
      error: (err) => console.error('Error al cargar:', err)
    });
  }
}
