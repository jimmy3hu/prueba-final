import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

// ✅ Interfaz con todos los campos requeridos
export interface Customer {
  id: number;
  name: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  birthDate: string;
}

@Injectable({
  providedIn: 'root'
})
export class NewUserService {
  private apiUrl = 'http://localhost:8080/customers';

  constructor(private http: HttpClient) {}

  createCustomer(customer: Customer): Observable<Customer> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post<Customer>(this.apiUrl, customer, { headers }).pipe(
      catchError(error => {
        console.error('Error creating customer:', error);
        return throwError(() => new Error(
          error.error?.message || 'Failed to create customer. Please try again later.'
        ));
      })
    );
  }

  updateCustomer(customer: Customer): Observable<Customer> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = `${this.apiUrl}/${customer.id}`;

    return this.http.put<Customer>(url, customer, { headers }).pipe(
      catchError(error => {
        console.error('Error updating customer:', error);
        return throwError(() => new Error(
          error.error?.message || 'Failed to update customer. Please try again later.'
        ));
      })
    );
  }

  // ✅ Nuevo método: eliminar cliente por ID
  deleteCustomer(id: number): Observable<void> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url).pipe(
      catchError(error => {
        console.error('Error deleting customer:', error);
        return throwError(() => new Error(
          error.error?.message || 'Failed to delete customer.'
        ));
      })
    );
  }
}

