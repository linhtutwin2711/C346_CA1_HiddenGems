# Hidden Gems — Place Discovery Journal
**C346 Mobile App Development — CA1 List App Prototype**

Hidden Gems is a personal journal app for keeping track of interesting places in Singapore that you **want to visit** or have **already visited**, such as cafés, hawker centres, attractions and shops. Think of it as a digital bucket list for exploring Singapore.

Ever seen a cool café on TikTok and forgotten its name? Hidden Gems keeps all those places in one list, and your data is saved on the phone, so it stays there even after you close the app.

---

## Features

### Main features (CA1 requirements)
| Requirement | How Hidden Gems meets it |
|---|---|
| List View | A **SectionList** groups places into 4 categories: Cafes, Food, Attractions, Shops |
| More than 1 screen with navigation | **Home**, **Add** and **Edit** screens using React Navigation (Stack Navigator) |
| Add items | **+ Add Gem** button opens the Add screen |
| Edit items | Tap any place in the list to open the Edit screen and change its details |
| Remove items | **Delete** button on the Edit screen |
| Summary calculation | **My Summary** button shows an alert with the overall results |
| StyleSheets and Flexbox | Warm cream theme, white rounded cards with shadow, side-by-side buttons, pastel section headers |

### Additional features
| Feature | Description | Where in the code |
|---|---|---|
| Data persistence | Places are saved with **AsyncStorage**, so they stay after the app is closed | `getData()` in `Home.js`, `setData()` in `Add.js` and `Edit.js` |
| Coloured section headers | Each category has its own colour | `renderSectionHeader` in `Home.js`, `bgcolor` in `Data.js` |
| Delete confirmation | An "Are you sure?" alert with Yes / No before deleting | Delete button in `Edit.js` |
| Input checking | Warns the user if the name, area or image link is empty, or if a visited place has no rating | Save buttons in `Add.js` and `Edit.js` |
| Reusable custom component | `InputBox` (label + text box) is used on both Add and Edit screens | `components/InputBox.js` |
| Place photos | Each place shows a photo loaded from an online image link | `<Image>` in `renderItem` (`Home.js`), `image` in `Data.js` |
| Photo on Edit screen | The Edit screen shows a large photo of the place, which updates when the image link is changed | `<Image>` in `Edit.js` |

---

## Each place stores
| Field | Example |
|---|---|
| Name | Chye Seng Huat Hardware |
| Area | Jalan Besar |
| Category | Cafes / Food / Attractions / Shops |
| Price range | $ / $$ / $$$ |
| Status | Want to Visit / Visited |
| Rating | 1 to 5 (only counted if Visited, 0 if not visited yet) |
| Image link | An online photo link, e.g. from Unsplash |

---

## The summary calculation
Pressing **My Summary** loops through every place in every section and shows:
- **Total places** in the list
- **Visited:** how many places have the status "Visited"
- **Want to visit:** total minus visited
- **Explored %:** visited ÷ total × 100, rounded with `Math.round()`
- **Average rating:** total rating of visited places ÷ number of visited places, rounded to 1 decimal place with `toFixed(1)`

---

## Screens
1. **Home:** title, **Add Gem** and **My Summary** buttons, and the list of places grouped by category
2. **Add:** form with Place Name, Area, Image Link, Category, Price Range, Status and Rating, plus **Save Gem** and **Back** buttons
3. **Edit:** the place's photo and current details (name, area, image link, price range, status, rating), plus **Save**, **Delete** and **Back** buttons

---

## How the data is saved (AsyncStorage)
1. When the Home screen opens, `getData()` looks for saved data under the name `"gemsdata"`.
   - If saved data is found, it is converted from text back into a list with `JSON.parse()`.
   - If nothing is saved yet (first time opening the app), the starting list from `Data.js` is used.
2. When going to the Add or Edit screen, the list is turned into text with `JSON.stringify()` and passed along as `datastring`.
3. After adding, editing or deleting, the updated list is turned back into text and saved with `AsyncStorage.setItem()`, and then the app returns to Home.

---

## Project structure
```
HiddenGems/
├── App.js              → Starts the app and shows the Navigation
├── Navigation.js       → Stack Navigator with Home, Add and Edit screens
├── Data.js             → Starting list of places (sections)
├── Home.js             → List screen, loading data, summary button
├── Add.js              → Add a new place and save it
├── Edit.js             → Edit or delete a place and save the changes
└── components/
    └── InputBox.js     → Reusable label + text input component
```

---

## How to run

1. Create a new Expo project:
   ```
   npx create-expo-app@latest HiddenGems --template blank
   cd HiddenGems
   ```
2. Install the packages:
   ```
   npm install @react-navigation/native
   npm install @react-navigation/native-stack
   npx expo install react-native-screens react-native-safe-area-context
   npm install @react-native-picker/picker
   npx expo install @react-native-async-storage/async-storage
   ```
3. Copy the project files into the folder (replace the existing `App.js`).
4. Start the app:
   ```
   npx expo start
   ```
5. Scan the QR code with the **Expo Go** app on your phone, or run `npm run android` to use the Android emulator.

### Testing that data is saved
1. Add a new place, or edit an existing one.
2. Close the app completely.
3. Open it again. Your changes should still be there.

---

## Technologies used
- React Native (Expo)
- React Navigation (Native Stack)
- @react-native-picker/picker
- @react-native-async-storage/async-storage

---

*Made by Alvin, Republic Polytechnic, for C346 Mobile App Development CA1.*
