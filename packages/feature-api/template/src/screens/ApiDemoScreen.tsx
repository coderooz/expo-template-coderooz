/**
 * @coderooz
 * @description API feature demo — connectivity, data fetching, pagination
 */

import { useState } from "react";
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { useApiRequest } from "@/hooks/useApiRequest";
import { usePaginatedQuery } from "@/hooks/usePaginatedQuery";
import { todoService, Todo } from "@/services/example/todoService";
import { userService, User } from "@/services/example/userService";
import { api } from "@/lib/api";

const PAGE_SIZE = 5;

function StatusBanner() {
  const { isOffline, isConnected, isInternetReachable } = useNetworkStatus();
  const text = isOffline
    ? "Offline"
    : isConnected === false
      ? "No connection"
      : isConnected === true && isInternetReachable
        ? "Online"
        : "Checking…";

  return (
    <View className="flex-row items-center justify-between px-4 py-2 bg-slate-800">
      <Text className="text-white text-sm font-medium">Connectivity</Text>
      <View className="flex-row items-center">
        <View
          className={`h-2.5 w-2.5 rounded-full mr-2 ${
            isOffline
              ? "bg-red-500"
              : isConnected === true && isInternetReachable
                ? "bg-green-500"
                : "bg-yellow-500"
          }`}
        />
        <Text className="text-slate-300 text-xs">{text}</Text>
      </View>
    </View>
  );
}

function TodosSection() {
  const { data, error, isLoading, isRefreshing, refetch } = useApiRequest(
    () => todoService.list({}),
  );

  if (isLoading) {
    return (
      <View className="py-10 items-center">
        <ActivityIndicator />
      </View>
    );
  }

  if (error) {
    return (
      <View className="px-4 py-6 bg-red-50 rounded-xl mx-4">
        <Text className="text-red-700 font-semibold mb-1">
          Failed to load todos
        </Text>
        <Text className="text-red-600 text-sm">
          {error.status ? `${error.status}: ` : ""}
          {error.message}
        </Text>
        <TouchableOpacity onPress={refetch} className="mt-3 self-start">
          <Text className="text-red-700 font-medium underline">Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="px-4 py-4">
      <View className="flex-row items-center justify-between mb-2">
        <Text className="text-base font-bold text-slate-900">
          Todos (useApiRequest)
        </Text>
        {isRefreshing && <ActivityIndicator size="small" />}
        <TouchableOpacity onPress={refetch}>
          <Text className="text-blue-600 font-medium text-sm">Refresh</Text>
        </TouchableOpacity>
      </View>
      {(data ?? []).slice(0, PAGE_SIZE).map((todo: Todo) => (
        <View
          key={todo.id}
          className="flex-row items-center py-2 border-b border-slate-200"
        >
          <View
            className={`h-4 w-4 rounded border mr-3 ${
              todo.completed ? "bg-green-500 border-green-500" : "border-slate-400"
            }`}
          />
          <Text className="flex-1 text-slate-800 text-sm">{todo.title}</Text>
        </View>
      ))}
    </View>
  );
}

function UsersSection() {
  const { items, hasNextPage, isLoadingMore, nextPage, refresh, error } =
    usePaginatedQuery(async (page, pageSize) => {
      const users = await userService.list();
      const start = (page - 1) * pageSize;
      return {
        data: users.slice(start, start + pageSize),
        page,
        pageSize,
        total: users.length,
        hasNext: start + pageSize < users.length,
        nextPage: start + pageSize < users.length ? page + 1 : null,
      };
    }, { pageSize: PAGE_SIZE });

  if (error) {
    return (
      <View className="px-4 py-4">
        <Text className="text-red-600">
          {error.status ? `${error.status}: ` : ""}
          {error.message}
        </Text>
      </View>
    );
  }

  return (
    <View className="px-4 py-4">
      <View className="flex-row items-center justify-between mb-2">
        <Text className="text-base font-bold text-slate-900">
          Users (usePaginatedQuery)
        </Text>
        <TouchableOpacity onPress={refresh}>
          <Text className="text-blue-600 font-medium text-sm">Refresh</Text>
        </TouchableOpacity>
      </View>
      {items.map((user: User) => (
        <View
          key={user.id}
          className="py-2 border-b border-slate-200"
        >
          <Text className="text-slate-900 font-medium">{user.name}</Text>
          <Text className="text-slate-500 text-sm">{user.email}</Text>
        </View>
      ))}
      {hasNextPage && (
        <TouchableOpacity
          onPress={nextPage}
          disabled={isLoadingMore}
          className="mt-4 py-3 bg-slate-900 rounded-xl items-center"
        >
          {isLoadingMore ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-medium">Load more</Text>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}

function RawRequestSection() {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRawRequest = async () => {
    setLoading(true);
    try {
      const response = await api.get<Todo>("/todos/1");
      setOutput(`GET /todos/1 → ${response.title ?? JSON.stringify(response)}`);
    } catch (error) {
      setOutput(`Error: ${String(error)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="px-4 py-4">
      <Text className="text-base font-bold text-slate-900 mb-2">
        Raw client call
      </Text>
      <TouchableOpacity
        onPress={handleRawRequest}
        disabled={loading}
        className="py-3 bg-blue-600 rounded-xl items-center"
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-medium">Send GET /todos/1</Text>
        )}
      </TouchableOpacity>
      {output !== "" && (
        <Text className="mt-3 text-slate-600 text-sm font-mono">{output}</Text>
      )}
    </View>
  );
}

export default function ApiDemoScreen() {
  return (
    <FlatList
      className="flex-1 bg-slate-100"
      data={[0]}
      renderItem={() => (
        <View>
          <StatusBanner />
          <TodosSection />
          <UsersSection />
          <RawRequestSection />
        </View>
      )}
      keyExtractor={() => "api-demo"}
    />
  );
}
