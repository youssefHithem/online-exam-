import { inject, Injectable } from '@angular/core';
import { AuthApi } from './base/AuthApi';
import { catchError, map, Observable, throwError } from 'rxjs';
import { AuthEndPoint } from './enums/AuthEndPoint';
import { AuthApiAdaptorService } from './adaptor/authapi.adaptor';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})

export class AuthService implements AuthApi {
  
  _httpClient = inject(HttpClient);

  _authApiAdaptorService=inject(AuthApiAdaptorService)


login(data: any): Observable<any> {
  
    return this._httpClient.post(AuthEndPoint.SIGNIN, data)
    .pipe(map(res=>this._authApiAdaptorService.adapt(res)));
}


register(data: any): Observable<any> {
  return this._httpClient.post(AuthEndPoint.REGISTER, data).pipe(
    map(res => this._authApiAdaptorService.adapt(res)),catchError(err=>throwError(()=>err))
    
  );
}

//Change password

changePassword(data: any): Observable<any> {
    return this._httpClient.patch(AuthEndPoint.CHANGEPASSWORD, data)
    .pipe(map(res=>this._authApiAdaptorService.adapt(res)));
}

forgetPassword(data: any): Observable<any> {
    return this._httpClient.post(AuthEndPoint.FORGETPASSWORD, data)
    .pipe(map(res=>this._authApiAdaptorService.adapt(res)));
}
verifyCode(data: any): Observable<any> {
    return this._httpClient.post(AuthEndPoint.VERIFYCODE, data)
    .pipe(map(res=>this._authApiAdaptorService.adapt(res)));
}

resetPassword(data: any): Observable<any> {
    return this._httpClient.put(AuthEndPoint.RESETPASSWORD, data)
    .pipe(map(res=>this._authApiAdaptorService.adapt(res)));
}

}
