import AccessControl "authorization/access-control";
import Stripe "stripe/stripe";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import OutCall "http-outcalls/outcall";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import List "mo:core/List";

actor {
  // Mixins
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // User & Charity Types
  public type SubscriptionStatus = { #active; #inactive; #lapsed; #cancelled };
  public type Plan = { #monthly; #yearly };

  public type UserProfile = {
    principal : Principal;
    name : Text;
    email : Text;
    subscriptionStatus : SubscriptionStatus;
    subscriptionPlan : Plan;
    subscriptionRenewalDate : Time.Time;
    charityId : Text;
    charityContributionPercent : Nat;
    totalWinnings : Nat;
    totalDonations : Nat;
    stripeCustomerId : ?Text;
    stripeSubscriptionId : ?Text;
  };

  public type Charity = {
    charityId : Text;
    name : Text;
    description : Text;
    blob : Storage.ExternalBlob;
    websiteUrl : Text;
    featured : Bool;
    active : Bool;
    eventsJson : Text;
    totalContributions : Nat;
  };

  public type Donation = {
    recordId : Text;
    userId : Principal;
    charityId : Text;
    amount : Nat;
    date : Time.Time;
  };

  // Scoring
  public type ScoreRecord = {
    scoreValue : Nat;
    date : Time.Time;
    userId : Principal;
  };

  public type DrawStatus = {
    #pending;
    #simulation;
    #published;
  };

  public type Draw = {
    drawId : Text;
    month : Text;
    status : DrawStatus;
    drawLogic : { #random; #algorithmic };
    drawnNumbers : [Nat];
    jackpotAmount : Nat;
    tier4Amount : Nat;
    tier3Amount : Nat;
    createdAt : Time.Time;
    publishedAt : Time.Time;
    totalPool : Nat;
  };

  public type VerificationStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type PaymentStatus = {
    #pending;
    #paid;
  };

  public type WinnerRecord = {
    winnerRecordId : Text;
    drawId : Text;
    userId : Principal;
    matchCount : Nat;
    prizeAmount : Nat;
    verificationStatus : VerificationStatus;
    paymentStatus : PaymentStatus;
    proofBlobId : ?Text;
  };

  public type DrawResult = {
    user : Principal;
    score : Nat;
    matches : Nat;
    prize : ?Nat;
  };

  public type DrawOutcome = {
    draw : Draw;
    results : [DrawResult];
    //details
    winners : ?[WinnerRecord];
  };

  public type CharityContributionStats = {
    totalContributions : Nat;
    charityTotals : [(Text, Nat)];
  };

  public type Analytics = {
    totalActiveSubscribers : Nat;
    totalPrizePool : Nat;
    totalCharityContributions : Nat;
    drawStats : [(Text, (Nat, Nat, Nat))]; // drawId -> (jackpot, tier4Amount, tier3Amount)
    winnerStats : [(Text, ?Text)];
  };

  public type UserSubscriptionStats = {
    totalSubscribedUsers : Nat;
    totalActiveSubscriptions : Nat;
    subscriptionBreakdown : (Nat, Nat, Nat, Nat);
    monthlySubscriptionCount : Nat;
    yearlySubscriptionCount : Nat;
    totalSubscriptionAmount : Nat;
  };

  public type PrizeAmountStats = {
    totalPrizePool : Nat;
    jackpotPool : Nat;
    tier4Pool : Nat;
    tier3Pool : Nat;
    remainingPool : Nat;
    totalWinners : Nat;
  };

  module Charity {
    public func compare(charity1 : Charity, charity2 : Charity) : Order.Order {
      Text.compare(charity1.name, charity2.name);
    };
  };

  module Donation {
    public func compare(donation1 : Donation, donation2 : Donation) : Order.Order {
      Text.compare(donation1.recordId, donation2.recordId);
    };
  };

  module ScoreRecord {
    public func compare(record1 : ScoreRecord, record2 : ScoreRecord) : Order.Order {
      Nat.compare(record1.scoreValue, record2.scoreValue);
    };
  };

  module WinnerRecord {
    public func compare(record1 : WinnerRecord, record2 : WinnerRecord) : Order.Order {
      switch (Text.compare(record1.drawId, record2.drawId)) {
        case (#equal) { Text.compare(record1.winnerRecordId, record2.winnerRecordId) };
        case (order) { order };
      };
    };
  };

  module Draw {
    public func compare(draw1 : Draw, draw2 : Draw) : Order.Order {
      switch (Text.compare(draw1.month, draw2.month)) {
        case (#equal) { Text.compare(draw1.drawId, draw2.drawId) };
        case (order) { order };
      };
    };
  };

  public type SubscriptionConfig = {
    monthlyPrice : Nat; // in pence/cents
    yearlyPrice : Nat;
    poolContributionPercent : Nat;
    charityContributionMinimum : Nat; // minimum percent to charity
    renewalProcessingDay : Nat;
  };

  // (Persistent) State
  public type State = {
    users : Map.Map<Principal, UserProfile>;
    totalPrizePool : Nat;
    jackpotCarryOverAmount : Nat;
    charities : Map.Map<Text, Charity>;
    donations : Map.Map<Text, Donation>;
    monthlyDraws : Map.Map<Text, Draw>;
    winnerRecords : Map.Map<Text, WinnerRecord>;
    scores : Map.Map<Principal, List.List<ScoreRecord>>;
    featuredCharity : ?Charity;
    lastPublishedDrawId : ?Text;
    config : SubscriptionConfig;
    prizePoolHistory : Map.Map<Text, Nat>;
    upgradeVersion : Nat;
    charityWinnersCount : Nat;
    drawCreationRecord : Map.Map<Text, Time.Time>;
  };

  // (Transient) State Initialization (to be persistent in final version)
  var state : State = {
    users = Map.empty<Principal, UserProfile>();
    totalPrizePool = 0;
    jackpotCarryOverAmount = 0;
    charities = Map.empty<Text, Charity>();
    donations = Map.empty<Text, Donation>();
    monthlyDraws = Map.empty<Text, Draw>();
    winnerRecords = Map.empty<Text, WinnerRecord>();
    scores = Map.empty<Principal, List.List<ScoreRecord>>();
    featuredCharity = null;
    lastPublishedDrawId = null;
    config = {
      monthlyPrice = 1500;
      yearlyPrice = 12000;
      poolContributionPercent = 30;
      charityContributionMinimum = 10;
      renewalProcessingDay = 1;
    };
    prizePoolHistory = Map.empty<Text, Nat>();
    upgradeVersion = 1;
    charityWinnersCount = 0;
    drawCreationRecord = Map.empty<Text, Time.Time>();
  };

  // Stripe Integration
  var stripeConfig : ?Stripe.StripeConfiguration = null;

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can set Stripe configuration");
    };
    stripeConfig := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (stripeConfig) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  public query func isStripeConfigured() : async Bool {
    stripeConfig != null;
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };
};
