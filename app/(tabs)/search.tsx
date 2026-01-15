import {View, Text, Image, FlatList, ActivityIndicator, ScrollView} from 'react-native'
import React, { useEffect, useState } from 'react'
import { images } from "@/constants/images";
import MovieCard from "@/components/MovieCard";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import {updateSearchCount} from "@/services/appwrite";

const Search = () => {

    const [searchQuery, setSearchQuery] = useState<string>('')
    const {
        data: movies,
        loading,
        refetch: loadingMovies,
        reset,
        error } = useFetch(() => fetchMovies({ query: searchQuery }), false)

    useEffect(() => {
        const timeoutId = setTimeout(async () => {
            if (searchQuery.trim()) {
                await loadingMovies()
            } else {
                reset()
            }
        }, 500)

        return () => clearTimeout(timeoutId)
    }, [searchQuery])

    useEffect(() => {
        if (movies && movies?.length > 0 && movies?.[0]) {
            updateSearchCount(searchQuery, movies[0])
        }
    }, [movies]);

    return (
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1 bg-primary">
            <Image
                source={images.bg}
                className="flex-1 absolute w-full z-0"
                resizeMode="cover"
            />
            <FlatList
                data={movies}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: 'center',
                    gap: 16,
                    marginVertical: 16
                }}
                contentContainerStyle={{ paddingBottom: 100 }}
                scrollEnabled={false}
                className="px-5"
                ListHeaderComponent={
                    <>
                        <View className="w-full justify-center items-center flex-row mt-20">
                            <Image source={icons.logo} className="w-12 h-10" resizeMode={"contain"} />
                        </View>
                        <View className="my-5">
                            <SearchBar onPress={() => console.log('ok')} placeholder="Search movie..."
                                value={searchQuery}
                                onChangeText={(text) => setSearchQuery(text)} />
                        </View>

                        {loading && (
                            <ActivityIndicator size={"large"} color="#000FF" className="my-3" />
                        )}

                        {error && (
                            <Text className="text-red-500 px-5 my-3">Error : {error.message}</Text>
                        )}

                        {!loading && !error && searchQuery.trim() && movies?.length! > 0 && (
                            <Text className="text-xl font-bold text-white">Search result for {' '}
                                <Text className="text-accent">{searchQuery}</Text></Text>
                        )}

                    </>


                }

                ListEmptyComponent={
                    !loading && !error ? (
                        <View className="mt-10 px-5">
                            <Text className="text-center text-gray-500">
                                {searchQuery.trim()
                                    ? "No movies found"
                                    : "Start typing to search for movies"}
                            </Text>
                        </View>
                    ) : null
                }
                renderItem={({ item }) => (
                    <MovieCard {...item} />
                )}
            />
        </ScrollView>
    )
}

export default Search