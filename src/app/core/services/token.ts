import { Injectable } from '@angular/core';
import { SecureStorage } from '@aparajita/capacitor-secure-storage';

@Injectable({
  providedIn: 'root'
})
export class Token {

  async setToken(token: string): Promise<void> {
    await SecureStorage.set('accessToken', token);
  }

  async getToken(): Promise<string | null> {
    const token = await SecureStorage.get('accessToken');

    return typeof token === 'string' ? token : null;
  }

  async removeToken(): Promise<void> {
    await SecureStorage.remove('accessToken');
  }
}
