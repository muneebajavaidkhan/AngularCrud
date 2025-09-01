import { Routes } from '@angular/router';
import { AddProdComponent } from './add-prod/add-prod.component';
import { MainContentComponent } from './main-content/main-content.component';
import { ProdlistComponent } from './prodlist/prodlist.component';
import { EditComponent } from './edit/edit.component';

export const routes: Routes = [
    {
        path: '',
        component:MainContentComponent,
        pathMatch: 'full'
    },
    {
        path: 'add-prod',
        component: AddProdComponent,
        pathMatch : 'full'
    },{
        path: 'Prodlist',
        component: ProdlistComponent,
        pathMatch : 'full'
    },
    {
        path: 'edit/:id',
        component: EditComponent,
        pathMatch : 'full'
    }
];
