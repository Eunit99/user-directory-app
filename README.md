# User Directory App

A modern React Native mobile application built with Expo that fetches and displays user data from a remote API. This project demonstrates best practices in state management, navigation, and UI design using TypeScript, Redux Toolkit, and Material Design for a technical assessment.

## Features

- **User List View** - Browse all users with **pull-to-refresh** functionality
- **User Details View** - Comprehensive user information display
- **Redux Toolkit State Management** - Centralized state with async thunk support
- **TypeScript** - Full type safety throughout the application
- **Material Design UI** - Clean, modern interface using React Native Paper
- **React Navigation** - Smooth navigation between screens
- **Error Handling** - User-friendly error messages with retry functionality
- **Loading States** - Visual feedback during data fetching

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20 or later) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Expo CLI** - Installed globally (optional but recommended)

  ```bash
  npm install -g expo-cli
  ```

For running on devices/emulators:

- **iOS**: macOS with Xcode installed
- **Android**: Android Studio with Android SDK
- **Mobile Device**: Expo Go app ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. **Clone or create the project**

   If starting fresh with Expo:

   ```bash
   npx create-expo-app user-directory-app -t expo-template-blank-typescript
   cd user-directory-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

   This will install all required packages including:

   - React Navigation
   - Redux Toolkit
   - React Native Paper
   - TypeScript type definitions

## Running the App

### Start the Development Server

```bash
npx expo start
```

This will start the Expo development server and display a QR code in your terminal.

### Run on Different Platforms

Once the development server is running, you have several options:

#### Option 1: Expo Go (Easiest for Testing)

1. Install **Expo Go** app on your mobile device
2. Scan the QR code shown in your terminal with:
   - **iOS**: Camera app
   - **Android**: Expo Go app
3. The app will load automatically

#### Option 2: iOS Simulator (macOS only)

```bash
npx expo start --ios
```

Or press `i` in the terminal after running `npx expo start`

**Requirements:**

- Xcode installed on your Mac
- iOS Simulator configured

#### Option 3: Android Emulator

```bash
npx expo start --android
```

Or press `a` in the terminal after running `npx expo start`

**Requirements:**

- Android Studio installed
- Android Virtual Device (AVD) created and running

#### Option 4: Web Browser

```bash
npx expo start --web
```

Or press `w` in the terminal after running `npx expo start`

**Note:** Some React Native features may not work in web mode.

## Project Structure

```txt
+---scripts
+---.vscode
|   \---.react
+---assets
|   \---images
+---constants
+---hooks
+---app
+---components
|   \---ui
+---src
|   +---screens
|   +---types
|   +---redux
|   |   \---slices
|   \---navigation
+---.expo
|   +---types
|   \---web
|       \---cache
|           \---production
|               \---images
|                   \---favicon
\---screenshots
```

## Development

### Type Checking

Run TypeScript type checking:

```bash
npm run ts:check
```

### Code Quality

The project uses TypeScript in strict mode for maximum type safety. Ensure all code passes type checking before committing.

### API Endpoint

The app fetches data from:

```txt
https://jsonplaceholder.typicode.com/users
```

This is a free REST API for testing and prototyping.

## App Navigation Flow

```txt
User List Screen (Home)
    ↓ (Tap on user)
User Detail Screen
    ↓ (Back button)
User List Screen
```

### User List Screen Features

- Displays all users in a scrollable list
- Shows Name, Email, and Company Name
- Pull down to refresh data
- Loading indicator during fetch
- Error handling with retry button

### User Detail Screen Features

- Complete user information
- Contact details (Email, Phone, Website)
- Full address information
- Company information (Name, Catch Phrase, Business)
- Material Design cards with icons

## Customization

### Modifying API Endpoint

Update the API URL in `src/redux/slices/userSlice.ts`:

```typescript
const API_URL = 'YOUR_API_ENDPOINT_HERE';
```

## Screenshots

![UserLists](./screenshots/1.jpg)

![UserDetails](./screenshots/2.jpg)

## Building for Production

### Create a Production Build

**For iOS:**

```bash
eas build -p ios
```

**For Android:**

```bash
eas build -p android
```

**Using EAS Build (Recommended):**

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure project
eas build:configure

# Build for both platforms
eas build --platform all
```

## Learn More

### Technologies Used

- **[Expo](https://docs.expo.dev/)** - React Native development platform
- **[React Native](https://reactnative.dev/)** - Mobile app framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Redux Toolkit](https://redux-toolkit.js.org/)** - State management
- **[React Navigation](https://reactnavigation.org/)** - Navigation library
- **[React Native Paper](https://callstack.github.io/react-native-paper/)** - Material Design components

### Additional Resources

- [Expo Documentation](https://docs.expo.dev/) - Learn about Expo features
- [React Native Documentation](https://reactnative.dev/docs/getting-started) - Core concepts
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - TypeScript guide
- [Redux Toolkit Tutorial](https://redux-toolkit.js.org/tutorials/overview) - State management

## Community

Join the Expo and React Native communities:

- [Expo Discord](https://chat.expo.dev) - Chat with developers
- [Expo Forums](https://forums.expo.dev) - Ask questions
- [GitHub Issues](https://github.com/expo/expo/issues) - Report bugs
- [React Native Community](https://reactnative.dev/community/overview) - Connect with others

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Next Steps

Now that you have the app running, consider:

1. **Exploring the code** - Start with `app/index.tsx` and follow the navigation flow
2. **Adding features** - Implement search, filtering, or favorites
3. **Improving UI** - Customize the design to match your brand
4. **Adding tests** - Implement unit and integration tests
5. **Deploying** - Publish your app to the App Store or Google Play

Happy coding!
