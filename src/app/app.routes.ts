import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { About } from './Ui/about/about';
import { Home } from './Ui/home/home';
import { Product } from './Ui/product/product';
import { CloudComputing } from './Ui/cloud-computing/cloud-computing';
import { CyberSecurity } from './Ui/cyber-security/cyber-security';
import { DevOps } from './Ui/devops/devops';
import { Singleview } from './Ui/singleview/singleview';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'product', component: Product },
  { path: 'cloud-computing', component: CloudComputing },
  { path: 'cyber-security', component: CyberSecurity },
  { path: 'devops', component: DevOps },
  { path: 'singleview-list/:titleid', component: Singleview }
];
