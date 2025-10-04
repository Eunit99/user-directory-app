# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Common Commands

### Installation
- **Install dependencies**:
  ```bash
  npm install
  ```

### Running the App
- **Start development server**:
  ```bash
  npx expo start
  ```
- **Run on iOS**:
  ```bash
  npx expo start --ios
  ```
- **Run on Android**:
  ```bash
  npx expo start --android
  ```
- **Run in Web Browser**:
  ```bash
  npx expo start --web
  ```
- **Type Checking**:
  ```bash
  npm run ts:check
  ```

## High-Level Architecture

The User Directory App is a React Native mobile application developed using Expo. This project focuses on presenting user data fetched from a remote API, demonstrating multiple aspects of mobile app design and development.

### Core Features
- **User List and Detail Views**: Handles displays of user data with navigation capabilities between list and detail views.
- **Redux Toolkit** for state management, ensuring centralized management of the application state with async thunk support.
- **TypeScript** is used throughout, enforcing strict type checking and providing enhanced development feedback.
- **Material Design UI** via React Native Paper, giving the application a modern and clean look.

### Directory Structure
- `/src`: Contains the main source code including screens, redux slices, and navigation setups.
- `/components`: Reusable UI components.
- `/hooks`: Custom hooks for logic reusability.
- **App Navigation**: User navigates between list and details screen with smooth transitions using React Navigation.

### API Usage
Data is fetched from a free REST API at `https://jsonplaceholder.typicode.com/users`, serving as a prototype data source for the application.

Ensure the development follows established UI/UX principles, maintain clean code practices using TypeScript, and rely on Redux for predictable state changes. This structure aims to help new developers quickly understand and get involved in the project efficiently.