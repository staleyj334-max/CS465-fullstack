import { Inject, Injectable } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { TripData } from './trip-data';
import { AuthResponse } from '../models/auth-response';

@Injectable({ providedIn: 'root' })
export class Authentication {

    // Setup storage and service access
    constructor(
        @Inject(BROWSER_STORAGE) private storage: Storage,
        private tripDataService: TripData
    ) { }

    // Variable to handle authentication responses
    authResp: AuthResponse = new AuthResponse();

    // Get token from Storage provider
    // NOTE: For this application the token is named 'travlr-token'
    public getToken(): string {
        let out: any;
        out = this.storage.getItem('travlr-token');

        // Return string even with no token
        if (!out) {
            return '';
        }
        return out;
    }

    // Save token to Storage provider
    public saveToken(token: string): void {
        this.storage.setItem('travlr-token', token);
    }

    // Logout of application and remove JWT from storage
    public logout(): void {
        this.storage.removeItem('travlr-token');
    }

    // Boolean to determine if we are logged in and token is still valid.
    // Even if we have a token we still have to reauthenticate if the 
    // token has expired
    public isLoggedIn(): boolean {
        const token: string = this.getToken();
        if (token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.exp > (Date.now() / 1000);
        } else {
            return false;
        }
    }

    // Retrieve current user. Should only be called after the calling method
    // has checked to make sure that the user isLoggedIn
    public getCurrentUser(): User {
        const token: string = this.getToken();
        const { email, name } = JSON.parse(atob(token.split('.')[1]));
        return { email, name } as User;
    }

    // Login method that leverages the login method in TripData. Because
    // that method returns an observable, we subscribe to the result and 
    // only process when the Observable condition is satisfied.
    // Uncomment the two console.log messages for additional debugging info.
    public login(user: User, passwd: string): void {
        this.tripDataService.login(user, passwd)
            .subscribe({
                next: (value: any) => {
                    if (value) {
                        console.log(value);
                        this.authResp = value;
                        this.saveToken(this.authResp.token);
                    }
                },
                error: (error: any) => {
                    console.log('Error: ' + error);
                }
            })
    }

    // Register method that leverages the register method in tripData
    // Because that method returns an observable, we subscribe to the
    // result and only process when the Observable condition is satisfied
    // Uncomment the two console.log messages for additional debugging
    // information. Please Note: This method is nearly identical to the
    // login method because the behavior of the API logs a new user in
    // immediately upon registration

    public register(user: User, passwd: string): void {
        this.tripDataService.register(user, passwd)
            .subscribe({
                next: (value: any) => {
                    if(value)
                    {
                        console.log(value);
                        this.authResp = value;
                        this.saveToken(this.authResp.token);
                    }
                },
                error: (error: any) => {
                    console.log('Error ' + error);
                }
            })
    }
}
