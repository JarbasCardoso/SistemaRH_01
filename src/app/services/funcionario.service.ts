import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { FuncionarioModel } from "../models/funcionario.model";
import { catchError,Observable,throwError } from "rxjs";

@Injectable({providedIn:"root"})
export class FuncionarioService{
     private http=inject(HttpClient);
     private url="https://jsonplaceholder.typicode.com/users";
      get(): Observable<FuncionarioModel[]>{
        return this.http.get<FuncionarioModel[]>(this.url).pipe(
            catchError(Erro=>{
                console.log("Erro ao buscar funcionario:",Erro);
                return throwError(()=>new Erro ("Erro ao buscar funcionario."))
            })
        )
      }
} 