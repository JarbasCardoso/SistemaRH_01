import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { CargoModel } from "../models/cargo.model";
import { catchError,Observable,throwError } from "rxjs";

@Injectable({providedIn:"root"})
export class CargoService{
    private http= inject(HttpClient);
    private url="https://jsonplaceholder.typicode.com/posts";
    get():Observable<CargoModel[]>{
        return this.http.get<CargoModel[]>(this.url).pipe(
            catchError(Erro=>{
                console.log("Erro ao buscar cargo:",Erro);
                return throwError(()=> new Erro("Erro ao buscar cargo."));
            })
        )
    }
}