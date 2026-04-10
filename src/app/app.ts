import { CommonModule } from '@angular/common';
import { Component, signal ,effect} from '@angular/core';

interface User{
  name: string;
  age : number
}

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  newTodo = signal('');

  todos = signal<{text : string; done : boolean}[]>([]);


  addTodo(){
    const text = this.newTodo().trim();

    if(text === ''){
      return;
    }
    this.todos.update(list => [...list,{text,done:false}]);

    this.newTodo.set('');
  }

  toggleTodo(index : number){
    this.todos.update(list =>
      list.map((item,i) =>
        i === index ? {
          ...item,done: !item.done
        } : item
      )
    );
  }

    deleteTodo(index: number){
      this.todos.update(list =>
        list.filter((_,i)=> i !== index));
      }


  }




