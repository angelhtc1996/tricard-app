//
//  ISReactModule.m
//  Tricard
//
//  Created by Esteban Fajardo Lopez on 28/10/21.
//

// ISReactModule.m
#import "ISReactModule.h"
#import <React/RCTLog.h>
#import <Evergage/Evergage.h>

@implementation ISReactModule

bool hasListeners;
EVGCampaign *activeCampaign;
EVGContext *evergageScreen;

// To export a module named ISReactModule
RCT_EXPORT_MODULE(ISReactModule);

RCT_EXPORT_METHOD(setUser: (NSString *) rut) {
  RCTLogInfo(@"iOS Module setUser >>> %@", rut);
  Evergage *evergage = [Evergage sharedInstance];
  evergage.userId = rut;
}

RCT_EXPORT_METHOD(setAttribute: (NSString*) attribute
                  value: (NSString*) value) {
  RCTLogInfo(@"SetAttribute >>> %@ with value >>> %@", attribute, value);
  Evergage *evergage = [Evergage sharedInstance];
  [evergage setUserAttribute: value forName: attribute];
}

RCT_EXPORT_METHOD(clearAttribute: (NSString*) attribute) {
  RCTLogInfo(@"clearAttribute >>> %@", attribute);
  Evergage *evergage = [Evergage sharedInstance];
  [evergage setUserAttribute: nil forName: attribute];
}

RCT_REMAP_METHOD(getUser, resolver: (RCTPromiseResolveBlock)resolve
                                       rejecter:(RCTPromiseRejectBlock)reject) {
  RCTLogInfo(@"iOS Module getUser");
  Evergage *evergage = [Evergage sharedInstance];
  NSString *user = evergage.userId;
  resolve(user);
}

RCT_EXPORT_METHOD(trackAction: (NSString *) action) {
  RCTLogInfo(@"iOS Module action >>> %@", action);
  Evergage *evergage = [Evergage sharedInstance];
  evergageScreen = [evergage globalContext];
  [evergageScreen trackAction: action];
}

- (NSArray<NSString*> *)supportedEvents {
  RCTLogInfo(@"supportEvents override");
  return @[@"onEmitCampaign"];
}

- (void)startObserving {
  hasListeners = YES;
  RCTLogInfo(@">>>> Start Observing! <<<<");
  
  Evergage *evergage = [Evergage sharedInstance];
  evergageScreen = [evergage globalContext];
  __weak typeof(self) weakSelf = self;
  EVGCampaignHandler handler = ^(EVGCampaign * __nonnull campaign) {
    RCTLogInfo(@">>>> handler campaign! <<<<");
    [weakSelf handleCampaign:campaign];
  };
  
  [evergageScreen setCampaignHandler:handler forTarget:@"testCampaign"];
  RCTLogInfo(@">>> Set campaign target! <<<");
}

- (void)stopObserving {
  hasListeners = NO;
  RCTLogInfo(@"Stop Observing");
}

-(void)handleCampaign:(nonnull EVGCampaign *)campaign {

  // Check if the same content is already visible/active (see Usage Details above).
  if (activeCampaign && [activeCampaign isEqual:campaign]) {
    RCTLogInfo(@"Ignoring campaign name %@ since equivalent content is already active", campaign.campaignName);
    return;
  }

  [evergageScreen trackImpression:campaign];

  if (!campaign.isControlGroup) {
    activeCampaign = campaign;
    RCTLogInfo(@"New active campaign name %@ for target %@ with data %@",
          campaign.campaignName, campaign.target, campaign.data);

    // Display campaign content
    //[self sendEventWithName:@"onEmitCampaign" body:@{@"data": @"data1"}];
    
    [self sendEventWithName:@"onEmitCampaign" body: campaign.data];
  }
}

@end
