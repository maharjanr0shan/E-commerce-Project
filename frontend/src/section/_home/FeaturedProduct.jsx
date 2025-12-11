import React from "react";
// import FeaturedCard from "../../components/FeaturedCard";
import { Box, Flex, IconButton, Image, Text } from "@chakra-ui/react";
import HomeHeadingText from "../../components/HomeHeadingText";
import { IoCartOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const stripHtmlTags = (html) => {
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;
  return tempDiv.textContent;
};

const FeaturedCard = ({ image, price, title, description }) => {
  return (
    <Box width={"full"} borderWidth="1px" borderRadius="lg" overflow="hidden">
      <Image
        src={image}
        alt={name}
        width="100%"
        height="250px"
        objectFit="cover"
      />

      <Box p="4">
        <Flex justify="space-between" align="center">
          <Box>
            <Text fontSize="xl" fontWeight="bold" isTruncated>
              {title}
            </Text>
            <Text fontSize="xl" fontWeight="bold" isTruncated>
              {stripHtmlTags(description)}
            </Text>
            <Text fontSize="lg">${price}</Text>
          </Box>
          <IconButton
            aria-label="Add to Cart"
            icon={<IoCartOutline />}
            size="lg"
            variant="unstyled"
            _hover={{ transform: "scale(1.2)" }}
            _active={{ transform: "scale(1)" }}
            minWidth="auto"
          />
        </Flex>
      </Box>
    </Box>
  );
};

const FeaturedProduct = () => {
  const ccc = useSelector((state) => state.product.product);

  return (
    <>
      <Box mt={6} width={{ base: "100%", lg: "70%" }} marginX="auto">
        <HomeHeadingText
          heading="Featured Products"
          paragraph="Our Featured Products"
        />
        <Flex flexWrap="wrap" justifyContent="space-between">
          {ccc &&
            ccc.map((product, index) => (
              <Box
                key={index}
                mb={5}
                flexBasis={{ base: "100%", sm: "50%", md: "25%" }}
                p={3}
              >
                <Link to={`/productsdetails/${product._id}`}>
                  <FeaturedCard
                    key={index}
                    title={product?.title || "Unnamed Product"}
                    brand={product.brand}
                    description={product.description}
                    price={product.price}
                  />
                </Link>
              </Box>
            ))}
        </Flex>
      </Box>
    </>
  );
};

export default FeaturedProduct;
