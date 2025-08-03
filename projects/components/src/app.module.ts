import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { WhitelistingUploadModule } from './lib/whitelisting-upload/whitelisting-upload.module';

@NgModule({
  imports: [
    WhitelistingUploadModule
  ],
  providers: [],
})
export class ComponentsAppModule {
}
