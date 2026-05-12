import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Car {
  id: number;
  image: string;
  name: string;
  seat: string;
  engine: string;
  fuel: string;
  speed: string;
  price: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  activeSection: string = 'home';
  mobileMenuOpen: boolean = false;

  // Account / Auth State
  authMode: 'login' | 'register' = 'login';
  isUserLoggedIn = false;
  authUser = '';
  authPass = '';
  authName = '';
  authError = '';

  cars: Car[] = [];

  // Contact state
  contactName = '';
  contactEmail = '';
  contactMsg = '';
  contactAlert = false;

  // Booking Modal State
  bookingModalOpen = false;
  selectedCarForBooking: Car | null = null;

  ngOnInit() {
    this.checkUserLogin();
    // Force re-seed to update broken image links in localStorage
    this.seedCars();
  }

  seedCars() {
    this.cars = [
      {
        id: 1,
        image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800',
        name: 'Porsche 911 Carrera',
        seat: '2',
        engine: '2023',
        fuel: 'Petrol',
        speed: '320',
        price: '5000'
      },
      {
        id: 2,
        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800',
        name: 'Mercedes AMG GT',
        seat: '2',
        engine: '2022',
        fuel: 'Petrol',
        speed: '310',
        price: '4500'
      },
      {
        id: 3,
        image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
        name: 'Chevrolet Corvette',
        seat: '2',
        engine: '2023',
        fuel: 'Petrol',
        speed: '300',
        price: '3800'
      },
      {
        id: 4,
        image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800',
        name: 'BMW M5 Competition',
        seat: '4',
        engine: '2024',
        fuel: 'Petrol',
        speed: '250',
        price: '3000'
      },
      {
        id: 5,
        image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800',
        name: 'Ferrari F8 Tributo',
        seat: '2',
        engine: '2022',
        fuel: 'Petrol',
        speed: '340',
        price: '8000'
      },
      {
        id: 6,
        image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800',
        name: 'Lamborghini Huracán',
        seat: '2',
        engine: '2023',
        fuel: 'Petrol',
        speed: '325',
        price: '7500'
      },
      {
        id: 7,
        image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800',
        name: 'Audi R8 V10',
        seat: '2',
        engine: '2021',
        fuel: 'Petrol',
        speed: '330',
        price: '4200'
      },
      {
        id: 8,
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
        name: 'BMW 3 Series',
        seat: '5',
        engine: '2023',
        fuel: 'Diesel',
        speed: '240',
        price: '1500'
      },
      {
        id: 9,
        image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800',
        name: 'Tesla Model S Plaid',
        seat: '5',
        engine: '2024',
        fuel: 'Electric',
        speed: '322',
        price: '3500'
      },
      {
        id: 10,
        image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800',
        name: 'Ford Mustang GT',
        seat: '4',
        engine: '2022',
        fuel: 'Petrol',
        speed: '250',
        price: '2200'
      },
      {
        id: 11,
        image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800',
        name: 'Mercedes-Benz G-Class',
        seat: '5',
        engine: '2023',
        fuel: 'Petrol',
        speed: '210',
        price: '4800'
      },
      {
        id: 12,
        image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800',
        name: 'Range Rover Sport',
        seat: '5',
        engine: '2024',
        fuel: 'Diesel',
        speed: '225',
        price: '3200'
      },
      {
        id: 13,
        image: 'https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?auto=format&fit=crop&q=80&w=800',
        name: 'Aston Martin Vantage',
        seat: '2',
        engine: '2021',
        fuel: 'Petrol',
        speed: '314',
        price: '6000'
      },
      {
        id: 14,
        image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800',
        name: 'Porsche Taycan',
        seat: '4',
        engine: '2023',
        fuel: 'Electric',
        speed: '260',
        price: '4000'
      },
      {
        id: 15,
        image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800',
        name: 'Lexus LC 500',
        seat: '4',
        engine: '2022',
        fuel: 'Petrol',
        speed: '270',
        price: '2800'
      }
    ];
    localStorage.setItem('cars', JSON.stringify(this.cars));
  }

  setSection(section: string) {
    this.activeSection = section;
    this.mobileMenuOpen = false;
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  // User Auth Methods
  checkUserLogin() {
    const loggedIn = localStorage.getItem('user_logged_in');
    if (loggedIn === 'true') {
      this.isUserLoggedIn = true;
      this.authName = localStorage.getItem('user_name') || 'User';
    }
  }

  toggleAuthMode(mode: 'login' | 'register') {
    this.authMode = mode;
    this.authError = '';
  }

  handleAuth() {
    this.authError = '';
    if (this.authMode === 'register') {
      if (!this.authName || !this.authUser || !this.authPass) {
        this.authError = 'Please fill all fields.';
        return;
      }
      // Simple mock registration
      localStorage.setItem('user_account', JSON.stringify({ email: this.authUser, pass: this.authPass, name: this.authName }));
      this.authMode = 'login';
      this.authError = 'Registration successful! Please login.';
      this.authPass = '';
    } else {
      const savedAcc = localStorage.getItem('user_account');
      if (savedAcc) {
        const acc = JSON.parse(savedAcc);
        if (acc.email === this.authUser && acc.pass === this.authPass) {
          this.isUserLoggedIn = true;
          this.authName = acc.name;
          localStorage.setItem('user_logged_in', 'true');
          localStorage.setItem('user_name', acc.name);
          this.setSection('home');
        } else {
          this.authError = 'Invalid email or password.';
        }
      } else {
        // Fallback demo user
        if (this.authUser === 'demo@user.com' && this.authPass === 'demo123') {
          this.isUserLoggedIn = true;
          this.authName = 'Demo User';
          localStorage.setItem('user_logged_in', 'true');
          localStorage.setItem('user_name', 'Demo User');
          this.setSection('home');
        } else {
          this.authError = 'Account not found. Use demo@user.com / demo123 or register.';
        }
      }
    }
  }

  logout() {
    this.isUserLoggedIn = false;
    localStorage.removeItem('user_logged_in');
    localStorage.removeItem('user_name');
    this.authUser = '';
    this.authPass = '';
  }

  // Contact Method
  submitContact() {
    this.contactAlert = true;
    setTimeout(() => {
      this.contactAlert = false;
      this.contactName = '';
      this.contactEmail = '';
      this.contactMsg = '';
    }, 3000);
  }

  // Booking Methods
  openBookingModal(car: Car | null = null) {
    if (!this.isUserLoggedIn) {
      alert("Please log in or create an account to book a car.");
      this.setSection('account');
      return;
    }

    if (car) {
      this.selectedCarForBooking = car;
    } else {
      this.selectedCarForBooking = this.cars[0] || null; // default to first car
    }
    this.bookingModalOpen = true;
  }

  closeBookingModal() {
    this.bookingModalOpen = false;
    this.selectedCarForBooking = null;
  }

  confirmBooking() {
    alert(`Success! Your booking for ${this.selectedCarForBooking?.name} has been confirmed. We will contact you shortly.`);
    this.closeBookingModal();
  }
}
