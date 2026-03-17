const monasteries = [
    {
        id: 1,
        name: "Hemis Monastery",
        location: "Ladakh",
        description: "Hemis Monastery is a Himalayan Buddhist monastery (gompa) of the Drukpa Lineage, in Hemis, Ladakh, India. It is famous for the annual Hemis festival honoring Padmasambhava.",
        image: "assets/images/hemis.jpg",
        price: 150,
        rating: 5,
        accommodation: "Traditional guest rooms available with heated flooring and organic vegetarian meals."
    },
    {
        id: 2,
        name: "Tawang Monastery",
        location: "Arunachal Pradesh",
        description: "Tawang Monastery is the largest monastery in India and second largest in the world after the Potala Palace in Lhasa, Tibet. It is situated in the valley of the Tawang Chu.",
        image: "assets/images/tawang.jpg",
        price: 120,
        rating: 5,
        accommodation: "Simple but comfortable dormitory style rooms. Morning prayers are open to guests."
    },
    {
        id: 3,
        name: "Thiksey Monastery",
        location: "Ladakh",
        description: "Thiksey Gompa or Thiksey Monastery is a gompa affiliated with the Gelug sect of Tibetan Buddhism. It is located on top of a hill in Thiksey village.",
        image: "assets/images/thiksey.jpg",
        price: 110,
        rating: 4,
        accommodation: "Guest house with panoramic views of the Indus Valley. Private baths available."
    },
    {
        id: 4,
        name: "Rumtek Monastery",
        location: "Sikkim",
        description: "Rumtek Monastery is the seat of the Karmapa Lama. It is one of the largest and most significant monasteries in Sikkim, featuring intricate Tibetan architecture.",
        image: "assets/images/rumtek.jpg",
        price: 95,
        rating: 4,
        accommodation: "Pilgrim guest house located just outside the main complex. Basic amenities."
    },
    {
        id: 5,
        name: "Namdroling Monastery",
        location: "Karnataka",
        description: "The Golden Temple. It is the largest teaching center of the Nyingma lineage of Tibetan Buddhism in the world, located in Bylakuppe.",
        image: "assets/images/namdroling.jpg",
        price: 80,
        rating: 5,
        accommodation: "Multiple guest houses in the settlement. Clean and affordable."
    },
    {
        id: 6,
        name: "Key Monastery",
        location: "Spiti Valley",
        description: "Key Gompa is a Tibetan Buddhist monastery located on top of a hill at an altitude of 4,166 metres above sea level, close to the Spiti River.",
        image: "assets/images/key.jpg",
        price: 130,
        rating: 5,
        accommodation: "Community halls for sleeping. Very rustic and authentic experience."
    }
];

// Export data for use in other scripts
if (typeof module !== 'undefined') {
    module.exports = monasteries;
}
