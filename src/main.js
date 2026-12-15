import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';
import { sayHello } from './lib/console.js';

const app = mount(App, {
  target: document.getElementById('app'),
});

sayHello();

export default app;
