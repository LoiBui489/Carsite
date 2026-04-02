import { Routes } from '@angular/router';
import {ProductsComponent} from './pages/products/products.component';
import {OrderComponent} from './pages/order/order.component';
import {CartComponent} from './pages/cart/cart.component';
import {HomeComponent} from './pages/home/home.component';

export const routes: Routes = [
  {
    path: "",
    redirectTo: "home/",
    pathMatch: "full"
  },
  {
    path: "home",
    component: HomeComponent
  },
  {
    path: "products",
    component: ProductsComponent
  },
  {
    path: "products/:id",
    component: ProductsComponent
  },
  {
    path: "orders",
    component: OrderComponent
  },
  {
    path: "cart",
    component: CartComponent
  }
];
