import { NgModule } from '@angular/core';
import { CliModule, resolveCliProviders, resolveCliModuleProvider } from '@qodalis/angular-cli';
import { guidModule } from '@qodalis/cli-guid';
import { filesModule } from '@qodalis/cli-files';
import { usersModule } from '@qodalis/cli-users';
import { standardPreset } from '@qodalis/cli-preset-standard';

@NgModule({
    declarations: [],
    imports: [CliModule],
    providers: [
        resolveCliProviders(),
        ...standardPreset.map((m) => resolveCliModuleProvider(m)),
        resolveCliModuleProvider(guidModule),
        resolveCliModuleProvider(filesModule),
        resolveCliModuleProvider(usersModule),
    ],
    bootstrap: [],
})
export class AppModule {}
