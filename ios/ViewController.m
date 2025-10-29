//
//  ViewController.m
//  Tricard
//
//  Created by Esteban Fajardo Lopez on 27/10/21.
//
#import "ViewController.h"
#import <UIKit/UIKit.h>
#import <Evergage/Evergage.h>
#import <React/RCTLog.h>

@implementation ViewController

- (void)viewWillAppear:(BOOL)animated {
  
  [super viewWillAppear:animated];
  
  RCTLogInfo(@"view Will Appear");
  NSLog(@"<<< view Will Appear controller >>>");
  
  __weak typeof(self) weakSelf = self;
  EVGCampaignHandler handler = ^(EVGCampaign * __nonnull campaign) {
    // Safest to perform a single method/operation on weakSelf, which will simply be a no-op if weakSelf is nil:
    [weakSelf handleCampaign:campaign];
  };
  // The target string uniquely identifies the expected data schema - here, a featured product:
  RCTLogInfo(@"Set campaign target");
  [self.evergageScreen setCampaignHandler:handler forTarget:@"test-campaign"];
}


- (void)handleCampaign:(nonnull EVGCampaign *)campaign {
  
  RCTLogInfo(@"Deteccion de campaña %@", campaign.campaignName);
  // Validate the campaign data since it's dynamic JSON. Avoid processing if fails.
  //  NSString *featuredProductName = campaign.data[@"keydata1"];
  //  if (![featuredProductName isKindOfClass:[NSString class]] || !featuredProductName.length) {
  //      return;
  //  }

  // Check if the same content is already visible/active (see Usage Details above).
  //  if (self.activeCampaign && [self.activeCampaign isEqual:campaign]) {
  //      RCTLogInfo(@"Ignoring campaign name %@ since equivalent content is already active", campaign.campaignName);
  //      return;
  //  }

  // Track the impression for statistics even if the user is in the control group.
  [self.evergageScreen trackImpression:campaign];

  // Only display the campaign if the user is not in the control group.
    if (!campaign.isControlGroup) {
      // Keep active campaign as long as needed for (re)display and comparison
//      self.activeCampaign = campaign;
      RCTLogInfo(@"New active campaign name %@ for target %@ with data %@",
                 campaign.campaignName, campaign.target, campaign.data);
    }
}

@end
