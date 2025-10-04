import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import {
  Appbar,
  Card,
  Title,
  Paragraph,
  Divider,
  List,
} from 'react-native-paper';
import { Address, RootStackParamList, User } from '../types/types';
import { useAppSelector } from '../redux/store';
import { selectUsers } from '../redux/slices/userSlice';



type UserDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'UserDetail'
>;

type UserDetailScreenRouteProp = RouteProp<RootStackParamList, 'UserDetail'>;

interface UserDetailScreenProps {
  route: UserDetailScreenRouteProp;
  navigation: UserDetailScreenNavigationProp;
}

const UserDetailScreen: React.FC<UserDetailScreenProps> = ({ route, navigation }) => {
  const { userId } = route.params;
  const users = useAppSelector(selectUsers);
  const user: User | undefined = users.find((u) => u.id === userId);

  const formatAddress = (address: Address): string => {
    return `${address.street}, ${address.suite}, ${address.city}, ${address.zipcode}`;
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => navigation.goBack()} />
          <Appbar.Content title="User Details" />
        </Appbar.Header>
        <View style={styles.centerContainer}>
          <Paragraph>User not found</Paragraph>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="User Details" />
      </Appbar.Header>

      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.mainTitle}>{user.name}</Title>
            <Paragraph style={styles.username}>@{user.username}</Paragraph>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Contact Information</Title>
            <Divider style={styles.divider} />

            <List.Item
              title="Email"
              description={user.email}
              left={(props) => <List.Icon {...props} icon="email" />}
              titleStyle={styles.listTitle}
              descriptionStyle={styles.listDescription}
            />

            <List.Item
              title="Phone"
              description={user.phone}
              left={(props) => <List.Icon {...props} icon="phone" />}
              titleStyle={styles.listTitle}
              descriptionStyle={styles.listDescription}
            />

            <List.Item
              title="Website"
              description={user.website}
              left={(props) => <List.Icon {...props} icon="web" />}
              titleStyle={styles.listTitle}
              descriptionStyle={styles.listDescription}
            />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Address</Title>
            <Divider style={styles.divider} />

            <List.Item
              title="Full Address"
              description={formatAddress(user.address)}
              left={(props) => <List.Icon {...props} icon="map-marker" />}
              titleStyle={styles.listTitle}
              descriptionStyle={styles.listDescription}
              descriptionNumberOfLines={3}
            />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Company Information</Title>
            <Divider style={styles.divider} />

            <List.Item
              title="Company Name"
              description={user.company.name}
              left={(props) => <List.Icon {...props} icon="office-building" />}
              titleStyle={styles.listTitle}
              descriptionStyle={styles.listDescription}
            />

            <List.Item
              title="Catch Phrase"
              description={user.company.catchPhrase}
              left={(props) => <List.Icon {...props} icon="lightbulb-outline" />}
              titleStyle={styles.listTitle}
              descriptionStyle={styles.listDescription}
              descriptionNumberOfLines={2}
            />

            <List.Item
              title="Business"
              description={user.company.bs}
              left={(props) => <List.Icon {...props} icon="briefcase" />}
              titleStyle={styles.listTitle}
              descriptionStyle={styles.listDescription}
              descriptionNumberOfLines={2}
            />
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    margin: 16,
    marginBottom: 8,
    elevation: 2,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  username: {
    fontSize: 16,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  divider: {
    marginBottom: 8,
  },
  listTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  listDescription: {
    fontSize: 14,
    color: '#666',
  },
});

export default UserDetailScreen;