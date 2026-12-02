import { Component, inject, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PilotaService } from '../../services/pilota-service';
import { Pilota } from '../../models/pilota.model';

@Component({
  selector: 'app-lista-piloti',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './lista-piloti.html',
  styleUrl: './lista-piloti.css'
})
export class ListaPiloti implements OnInit {
  private service = inject(PilotaService);
  piloti = signal<Pilota[]>([]);
  loading = signal(true);
  errore = signal('');

  ngOnInit() {
    this.service.getPiloti().subscribe({
      next: dati => { this.piloti.set(dati); this.loading.set(false); },
      error: err => { this.errore.set('Errore ' + err.status);
                      this.loading.set(false); }
    });
  }
}