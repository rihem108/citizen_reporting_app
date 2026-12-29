import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import NewReport from '../components/NewReport';
import Login from '../components/Login';
import HomePage from '../components/HomePage';
import Register from '../components/Register';
import AdminHome from '../components/AdminHome';
import AdminReports from '../components/AdminReports';
import AdminReportDetail from '../components/AdminReportDetail';
import AdminUsers from '../components/AdminUsers';
import DatabaseViewer from '../components/DataViewer';

const Stack = createStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: '#AF6DDB' },
                    headerTintColor: '#FFF',
                }}
            >
                <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
                <Stack.Screen name="Home" component={HomePage} options={{ title: 'My Reports' }} />
                <Stack.Screen name="NewReport" component={NewReport} options={{ title: 'New report' }} />
                <Stack.Screen name="Register" component={Register} options={{ headerShown: false }} /> 
                
                <Stack.Screen name="AdminHome" component={AdminHome} options={{ headerShown: false }} />
                
                <Stack.Screen name="AdminReports" component={AdminReports} options={{ headerShown: false }} />
                <Stack.Screen name="AdminReportDetail" component={AdminReportDetail} options={{ headerShown: false }} />
                <Stack.Screen name="AdminUsers" component={AdminUsers} options={{ headerShown: false }} />

                <Stack.Screen name="DataViewer" component={DatabaseViewer} options={{ title: 'Database' }} />
                
            </Stack.Navigator>
        </NavigationContainer>
    )
}