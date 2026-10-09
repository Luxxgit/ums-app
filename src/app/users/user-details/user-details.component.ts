import { Component, OnInit } from '@angular/core';
import { User, UserService } from '../user-service';
import { ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-user-details',
  standalone: false,
  styleUrl: './user-details.component.css',
  templateUrl: './user-details.component.html',
})
export class UserDetailsComponent implements OnInit{

  user: User | null = null;
  constructor(private userService: UserService, private route:ActivatedRoute) {}
    
  ngOnInit(): void {
      this.route.paramMap.subscribe(param => {
      const theId = param.get('id');
      // Se non c'è l'id o non è un numero valido, esce subito
      if (!theId || isNaN(Number(theId))) return;
      const id = Number(theId);
      this.user = this.userService.getUser(id); 
      
      //const fullSegment = `${theId}/show`;
    })
  }

}
