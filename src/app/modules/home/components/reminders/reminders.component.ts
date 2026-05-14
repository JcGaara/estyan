import { Component,OnInit,DoCheck, ElementRef ,} from '@angular/core';

import { HomeService } from '../../home.service';
import dayjs from 'dayjs';
import { ScrollChunksHomeService } from 'src/app/shared/services/scroll-chunks-home.service';
import { HOME_APPLICATION_SCROLL } from 'src/app/shared/utils/Constantes';
import { ScrollChunksCompleteervice } from 'src/app/shared/services/scroll-chunks-complete.service';
import { HiddeLoaderService } from 'src/app/shared/services/hidde-loader-banner';

@Component({
    selector: 'app-reminders',
    templateUrl: './reminders.component.html',
    styleUrls: ['./reminders.component.scss'],
    standalone: false
})
export class RemindersComponent  implements OnInit,DoCheck{

  public toggleRemiders= false;
  public toggleRemindersFinish=true;


  constructor(
    public homeService: HomeService,
    private elRef: ElementRef,
    private scrollChunksHomeService:ScrollChunksHomeService,
    private scrollChunksCompleteervice:ScrollChunksCompleteervice,
    public hiddeLoaderService:HiddeLoaderService
  ) {}


  async ngOnInit() {
    
    
    this.hiddeLoaderService.sharedVariable$.subscribe((HIDDEN: boolean)=>{
    if(HIDDEN){  
    this.scrollChunksHomeService.sharedVariable$.subscribe(({HOME_APPLICATION_SECTION,IS_SHOW})=>{
      if(HOME_APPLICATION_SECTION==HOME_APPLICATION_SCROLL.REMINDERS
        && IS_SHOW
      ){
        this.homeService.getDataReminders().subscribe({
          next: (response) => {
            this.scrollChunksCompleteervice.updateSharedVariable(HOME_APPLICATION_SCROLL.REMINDERS,true);
            let dataReminders: any = response
            this.homeService.dataReminders= dataReminders.data.filter((item :any)=> {              
              return item.wasContacted==false;
            });
          // this.showReminders();
          },
          error: (e: any) => {           
            this.scrollChunksCompleteervice.updateSharedVariable(HOME_APPLICATION_SCROLL.REMINDERS,true);
            console.log(e);
          },
        });
      }

    })
    }
    else{
      
      this.homeService.getDataReminders().subscribe({
        next: (response) => {
          this.scrollChunksCompleteervice.updateSharedVariable(HOME_APPLICATION_SCROLL.REMINDERS,true);
          let dataReminders: any = response
          this.homeService.dataReminders= dataReminders.data.filter((item :any)=> {              
            return item.wasContacted==false;
          });
        // this.showReminders();
        },
        error: (e: any) => {           
          this.scrollChunksCompleteervice.updateSharedVariable(HOME_APPLICATION_SCROLL.REMINDERS,true);
          console.log(e);
        },
      });

    }
    })
  }

  onContacted(){
   
   // this.showReminders();
   
  }

  showReminders(){

    setTimeout(()=>{

      let remindersList= this.elRef.nativeElement.querySelectorAll(".personal-group-item.reminder");

      this.toggleRemiders=false;
      remindersList.forEach((element:any,index:any) => {
        element.style.display = 'none';
        element.classList.add("false");
      })
      
      let btnMore = this.elRef.nativeElement.querySelector(".show-more-remiders");
      let heightReminders =  this.elRef.nativeElement!.clientHeight - 84 ;

      let count =Math.trunc(heightReminders / 56);
      
      remindersList= this.elRef.nativeElement.querySelectorAll(".personal-group-item.reminder");
      let remindersCount=  remindersList.length;

      if(count>=1 ){
          remindersList.forEach((element:any,index:any) => {
            if(index <= count-1){
              element.style.display="grid";
              element.classList.add("false");
            }else{
              element.classList.remove("false");
              element.classList.add("hide");
            }
          });

          btnMore.style.display = 'block';
      }else{
          remindersList.forEach((element:any,index:any) => {
            if(index < 3 ){
              element.style.display="grid";
              element.classList.add("false");
            }else{
              element.classList.add("hide");
              element.classList.remove("false");
            }
          });
      }

      if(count >= remindersCount || (count==0 &&  remindersCount <= 3)    ){
        btnMore.style.display = 'none';
      }else{
        btnMore.style.display = 'block';
      }

    }, 500);
  }

  ngDoCheck(): void {

  }

  getBirth(strDate:any){
    let date = dayjs(strDate);
   return date.format("DD") +  " de "+ date.format("MMMM")
  }

  toggleRemindersAction($event:Event){
     $event.preventDefault();
    
     if(!this.toggleRemiders){
     let remindersList= this.elRef.nativeElement.querySelectorAll(".personal-group-item.reminder.hide");
     remindersList.forEach((element:any,index:any) => {     
      setTimeout( ()=> {
        element.style.display="grid";
        element.classList.add("false");
      }, 20);
    });
    
    }else{
      let remindersList= this.elRef.nativeElement.querySelectorAll(".personal-group-item.reminder.hide");
      remindersList.forEach((element:any,index:any) => {     
       setTimeout( ()=> {
         element.style.display="none";
         element.classList.remove("false");
       }, 20);
     });

      
    }

    this.toggleRemiders=!this.toggleRemiders;
/*
    let btnMore = this.elRef.nativeElement.querySelector(".show-more-remiders");
    
    btnMore.style.display = 'none';
*/


  }

  getName(item: any) {
    let firstName = item?.firstName?.split(' ')[0];
    let lastName = item?.lastName?.split(' ')[0];
    return `${(item?.knownAs?.toLowerCase() ?? firstName?.toLowerCase())} ${lastName?.toLowerCase()}`;
  }


}
