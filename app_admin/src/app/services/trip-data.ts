import { Inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

import { Trip } from "../models/trip";

import { User } from "../models/user";
import { AuthResponse } from "../models/auth-response";
import { BROWSER_STORAGE } from "../storage";

@Injectable({
    providedIn: 'root'
})

export class TripData {

    constructor(
        private http: HttpClient,
        @Inject(BROWSER_STORAGE) private storage: Storage
    ) {}
    url = 'http://localhost:3000/api/trips';
    private apiBaseUrl = 'http://localhost:3000/api';

    getTrips(): Observable<Trip[]> {
        return this.http.get<Trip[]>(this.url);
    }
    
    addTrip(formData: Trip): Observable<Trip> {
        return this.http.post<Trip>(this.url, formData);
    }

    getTrip(tripCode: string): Observable<Trip[]> {
        return this.http.get<Trip[]>(this.url + '/' + tripCode);
    }

    updateTrip(formData: Trip): Observable<Trip> {
        return this.http.put<Trip>(this.url + '/' + formData.code, formData);
    }

    private makeAuthApiCall(urlPath: string, user: User, passwd: string): Observable<AuthResponse> {
        const url: string = `${this.apiBaseUrl}/${urlPath}`
        return this.http.post<AuthResponse>(url, {
        email: user.email,
        name: user.name,
        password: passwd
        });
    }

    // Call to /login endpoint, return JWT
    public login(user: User, passwd: string): Observable<AuthResponse> {
        return this.makeAuthApiCall('login', user, passwd);
    }

    // Call to /register endpoint, creates user and returns JWT
    public register(user: User, passwd: string): Observable<AuthResponse> {
        return this.makeAuthApiCall('register', user, passwd);
    }
}