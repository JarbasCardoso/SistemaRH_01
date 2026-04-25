import { Routes } from '@angular/router';
import { Funcionarios } from './components/funcionarios/funcionarios';
import { Cargos } from './components/cargos/cargos';
import { Depaertamentos } from './components/depaertamentos/depaertamentos';

export const routes: Routes = [

    {path: '' , redirectTo: ' funcionarios', pathMatch: 'full'},
    {path :'funcionarios', component: Funcionarios},
    {path: 'cargos', component: Cargos},
    {path: 'departamentos', component: Depaertamentos}

];
