
import { Routes } from '@angular/router';
import { LoginComponent } from './components/login.component';
import { EmailVerifyComponent } from './components/email-verify.component';
import { SecurityResetComponent } from './components/security-reset.component';
import { ContractComponent } from './components/contract.component';
import { HomeFeedComponent } from './components/home-feed.component';
import { PostDetailComponent } from './components/post-detail.component';
import { SearchDiscoveryComponent } from './components/search-discovery.component';
import { UserProfileComponent } from './components/user-profile.component';
import { CreationStudioComponent } from './components/creation-studio.component';
import { PipelineComponent } from './components/pipeline.component';
import { ModerationCaseComponent } from './components/moderation-case.component';
import { AppealsComponent } from './components/appeals.component';
import { WalletComponent } from './components/wallet.component';
import { TransactionHistoryComponent } from './components/transaction-history.component';
import { StakingComponent } from './components/staking.component';
import { NotificationsComponent } from './components/notifications.component';
import { SupportComponent } from './components/support.component';
import { TrainingHubComponent } from './components/training-hub.component';
import { ForensicsLabComponent } from './components/forensics-lab.component';
import { ScorecardComponent } from './components/scorecard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home-feed', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'email-verify', component: EmailVerifyComponent },
  { path: 'security-reset', component: SecurityResetComponent },
  { path: 'contract', component: ContractComponent },
  { path: 'home-feed', component: HomeFeedComponent },
  { path: 'post-detail', component: PostDetailComponent },
  { path: 'search', component: SearchDiscoveryComponent },
  { path: 'profile', component: UserProfileComponent },
  { path: 'creation', component: CreationStudioComponent },
  { path: 'pipeline', component: PipelineComponent },
  { path: 'moderation', component: ModerationCaseComponent },
  { path: 'appeals', component: AppealsComponent },
  { path: 'wallet', component: WalletComponent },
  { path: 'transactions', component: TransactionHistoryComponent },
  { path: 'staking', component: StakingComponent },
  { path: 'notifications', component: NotificationsComponent },
  { path: 'support', component: SupportComponent },
  { path: 'training', component: TrainingHubComponent },
  { path: 'forensics', component: ForensicsLabComponent },
  { path: 'scorecard', component: ScorecardComponent },
];
