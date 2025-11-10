import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  RefreshControl
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = 'http://172.17.224.1:3000/api';

export default function EmployeeDashboard({ navigation }) {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [attendance, setAttendance] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const token = await AsyncStorage.getItem('token');
    const userData = JSON.parse(await AsyncStorage.getItem('user'));
    setUser(userData);

    try {
      const headers = { Authorization: `Bearer ${token}` };
      
      const [tasksRes, attendanceRes] = await Promise.all([
        axios.get(`${API_URL}/tasks`, { headers }),
        axios.get(`${API_URL}/attendance/status`, { headers })
      ]);

      setTasks(tasksRes.data.tasks || []);
      setAttendance(attendanceRes.data.attendance);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleAttendance = async () => {
    const token = await AsyncStorage.getItem('token');
    const endpoint = attendance && !attendance.checkOut ? 'checkout' : 'checkin';

    try {
      await axios.post(`${API_URL}/attendance/${endpoint}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      await loadData();
      Alert.alert('Success', `Successfully ${endpoint === 'checkin' ? 'checked in' : 'checked out'}`);
    } catch (error) {
      Alert.alert('Error', error.response?.data?.error || 'Operation failed');
    }
  };

  const toggleTask = async (taskId, completed) => {
    const token = await AsyncStorage.getItem('token');
    try {
      await axios.put(`${API_URL}/tasks/${taskId}`, 
        { completed, progress: completed ? 100 : 0 },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      await loadData();
    } catch (error) {
      Alert.alert('Error', 'Failed to update task');
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.clear();
    navigation.replace('Login');
  };

  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Good Morning, {user?.name}</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Attendance Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Attendance</Text>
          <View style={styles.attendanceRow}>
            <Text style={styles.attendanceText}>
              {attendance 
                ? attendance.checkOut 
                  ? `Checked-in: ${attendance.checkIn} | Out: ${attendance.checkOut}`
                  : `Checked-in at: ${attendance.checkIn}`
                : 'Not checked in yet'}
            </Text>
            <TouchableOpacity
              style={[styles.button, attendance?.checkOut && styles.buttonDisabled]}
              onPress={handleAttendance}
              disabled={attendance?.checkOut}
            >
              <Text style={styles.buttonText}>
                {attendance 
                  ? attendance.checkOut 
                    ? 'Completed' 
                    : 'Check-Out'
                  : 'Check-In'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tasks Section */}
        <Text style={styles.sectionTitle}>
          Today's Tasks ({completedTasks}/{tasks.length} Completed)
        </Text>

        {tasks.map((task) => (
          <View key={task.id} style={styles.taskCard}>
            <View style={styles.taskContent}>
              <TouchableOpacity
                style={styles.checkbox}
                onPress={() => toggleTask(task.id, !task.completed)}
              >
                {task.completed && <View style={styles.checkboxChecked} />}
              </TouchableOpacity>
              <View style={styles.taskInfo}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskDue}>Due: {task.dueTime}</Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${task.progress}%` }]} />
            </View>
          </View>
        ))}

        {/* AI Insight */}
        <View style={[styles.card, styles.insightCard]}>
          <Text style={styles.insightTitle}>💡 AI Insight</Text>
          <Text style={styles.insightText}>
            Tip: Try the Pomodoro Technique for deep focus tasks. Work in 25-minute intervals with short breaks.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#1E1E1E',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  logoutText: {
    color: '#00BFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  attendanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attendanceText: {
    color: '#A9A9A9',
    fontSize: 14,
    flex: 1,
  },
  button: {
    backgroundColor: '#00BFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonDisabled: {
    backgroundColor: '#555',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  taskCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  taskContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#00BFFF',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    width: 14,
    height: 14,
    borderRadius: 3,
    backgroundColor: '#00BFFF',
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  taskDue: {
    color: '#A9A9A9',
    fontSize: 14,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(0, 191, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#00BFFF',
  },
  insightCard: {
    backgroundColor: 'rgba(0, 191, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(0, 191, 255, 0.3)',
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00BFFF',
    marginBottom: 8,
  },
  insightText: {
    color: '#A9A9A9',
    fontSize: 14,
    lineHeight: 20,
  },
});
