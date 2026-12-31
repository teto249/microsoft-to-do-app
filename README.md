# To-Do App (React Native)

A mobile to-do app for iOS and Android, inspired by Microsoft To Do. Built with React Native and Expo.

<p>
  <img src="shots/WhatsApp%20Image%202026-01-01%20at%2016.47.09.jpeg" width="200" alt="Lists menu" />
  <img src="shots/WhatsApp%20Image%202026-01-01%20at%2016.47.10.jpeg" width="200" alt="My Day screen" />
  <img src="shots/WhatsApp%20Image%202026-01-01%20at%2016.47.12.jpeg" width="200" alt="All tasks screen" />
  <img src="shots/WhatsApp%20Image%202026-01-01%20at%2016.47.13.jpeg" width="200" alt="Planned screen" />
</p>

## Features

- Separate lists: My Day, Important, Planned, Assigned to Me and all tasks
- Add tasks and mark them as completed
- Light and dark appearance

## Built with

React Native, Expo, React Navigation, Zustand

## Run it

```bash
npm install
npx expo start
```

Then open it in Expo Go, an Android emulator or an iOS simulator.

## Project structure

- `screens`: one file per list
- `components`: shared interface parts
- `store/TasksStore.js`: task state, kept in memory while the app is open
