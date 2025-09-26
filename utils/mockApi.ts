// This is a simplified version of the profile data needed for simulation
export interface SimulatableProfile {
    followers: number | null;
    posts: number | null;
}

// Simulates plausible changes in a profile's stats over time
export const simulateProfileUpdate = (profile: SimulatableProfile): SimulatableProfile => {
    const newProfile = { ...profile };
    const changeType = Math.random();

    let followers = newProfile.followers ?? 0;

    // Simulate follower changes
    if (changeType < 0.05) { // 5% chance of a dramatic bot purge
        followers = Math.floor(followers * (0.3 + Math.random() * 0.4)); // Lose 30-70% of followers
    } else if (changeType < 0.15) { // 10% chance of viral growth
        followers += Math.floor(Math.random() * 5000 + 1000);
    } else { // 80% chance of normal fluctuation
        // Fluctuate by up to +/- 1%
        const fluctuation = followers * 0.01;
        const followerChange = Math.floor(Math.random() * (fluctuation * 2) - fluctuation);
        followers = Math.max(0, followers + followerChange);
    }
    newProfile.followers = Math.floor(followers);

    // Simulate post changes
    const postChange = Math.random() > 0.8 ? 1 : 0; // 20% chance of a new post
    newProfile.posts = (newProfile.posts ?? 0) + postChange;

    return newProfile;
};
