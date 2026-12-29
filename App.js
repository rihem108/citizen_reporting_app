import AppNavigator from './src/navigation/AppNavigator';

// The provider that shares the data (user, reports...) with every screen
import { DataProvider } from './src/data/DataContext';

export default function App() {
    return (
        // Everything inside <DataProvider> can use useData()
        <DataProvider>
            <AppNavigator />
        </DataProvider>
    );
}