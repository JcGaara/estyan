import { Injectable } from '@angular/core';
import { BehaviorSubject, distinctUntilChanged } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CampaginsChunksCompleteService {
  private changeEventCampaign = new BehaviorSubject<string>("");
  private changeTrackingEventCampaign = new BehaviorSubject<any>(null);
  private loadEventCurrentCampaign = new BehaviorSubject<string>("");


  private getCampaigns= new BehaviorSubject<any[]>([]);

 
  loadEventCurrentCampaign$ = this.loadEventCurrentCampaign.asObservable().pipe(
    distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr)));

  changeTrackingEventCampaign$ = this.changeTrackingEventCampaign.asObservable();

  changeEventCampaign$ = this.changeEventCampaign.asObservable().pipe(
    distinctUntilChanged((prev, curr) => prev === curr)
  );

  getCampaigns$ = this.getCampaigns.asObservable().pipe(
    distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr))
  );

  ngChangeEventCampaign(campaignKey:string) {
    this.changeEventCampaign.next(campaignKey);
  }

  ngChangeTrackingEventCampaign(campaignKey:any) {
    this.changeTrackingEventCampaign.next(campaignKey);
  }

  ngLoadEventCurrentCampaign(campaign:string) {
    this.loadEventCurrentCampaign.next(campaign);
  }

  ngGetCampaigns(campaigns:any[]) {
    this.getCampaigns.next(campaigns);
  }

  
}
