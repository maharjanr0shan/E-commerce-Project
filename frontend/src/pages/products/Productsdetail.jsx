import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Stack,
  Text,
  Image,
  Flex,
  VStack,
  Button,
  Heading,
  SimpleGrid,
  StackDivider,
  useColorModeValue,
  List,
  ListItem,
  NumberDecrementStepper,
  NumberIncrementStepper,
  NumberInputStepper,
  NumberInputField,
  NumberInput,
  HStack,
} from "@chakra-ui/react";
import { MdLocalShipping } from "react-icons/md";
import { CiStar } from "react-icons/ci";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { getsingleproduct } from "../../features/Product/ProductSlice";

const Productsdetail = () => {
  const { id } = useParams(); // Get the product ID from the URL
  const products = useSelector((state) => state.product.product); // Access products from Redux
  const [product, setProduct] = useState(null);
  console.log(products, "ayo?");
  const dispatch = useDispatch();
  console.log(id, "hamro");

  // Fetch product details based on ID
  useEffect(() => {
    window.scrollTo(0, 0);

    
  }, []);

  useEffect(() => {
    dispatch(getsingleproduct(id));
  }, []);

  const singleproduct = useSelector((state) => state.product.singleproduct);
  console.log(singleproduct, "single?");

  const onSubmit = () => {
    console.log("Add to cart clicked");
  };

  // Show a loading message until the product data is available
  // if (!product) {
  //   return <Text>Loading...</Text>;
  // }

  return (
    <Container align={"top"} maxW={"7xl"} width={"80%"}>
      <SimpleGrid
        columns={{ base: 1, lg: 2 }}
        spacing={{ base: 8, md: 10 }}
        py={{ base: 18 }}
      >
        <Flex>
          <Image
            rounded={"md"}
            alt={singleproduct?.title}
            src={singleproduct?.images}
            fit={"cover"}
            align={"center"}
            w={"100%"}
            h={{ base: "100%", sm: "400px", lg: "500px" }}
          />
        </Flex>
        <Stack spacing={{ base: 6, md: 5 }}>
          <Box as={"header"}>
            <Heading
              lineHeight={1.1}
              fontWeight={500}
              fontSize={{ base: "2xl", sm: "4xl", lg: "5xl" }}
            >
              {singleproduct?._id}
            </Heading>
            <Text
              color={useColorModeValue("gray.900", "gray.400")}
              fontWeight={300}
              fontSize={"2xl"}
            >
              ${singleproduct?.price.toFixed(2)} USD
            </Text>
            {/* <Box display="flex" mt="2" alignItems="center">
              {Array(product.rating || 5)
                .fill("")
                .map((_, i) => (
                  <CiStar key={i} />
                ))}
            </Box> */}
          </Box>

          <Stack
            spacing={{ base: 4, sm: 6, md: 4 }}
            direction={"column"}
            divider={
              <StackDivider
                borderColor={useColorModeValue("gray.200", "gray.600")}
              />
            }
          >
            <VStack spacing={{ base: 4, sm: 6 }}>
              <Text fontSize={"lg"}>{singleproduct?.description}</Text>
            </VStack>

            <Box>
              <Text
                fontSize={{ base: "16px", lg: "18px" }}
                color={useColorModeValue("yellow.500", "yellow.300")}
                fontWeight={"500"}
                textTransform={"uppercase"}
                mb={"4"}
              >
                Product Details
              </Text>

              {/* <List spacing={2}>
                {product.details?.map((detail, index) => (
                  <ListItem key={index}>
                    <Text as={"span"} fontWeight={"bold"}>
                      {detail.label}:
                    </Text>{" "}
                    {detail.value}
                  </ListItem>
                ))}
              </List> */}
            </Box>
          </Stack>

          <HStack spacing={4} mt={9}>
            <NumberInput size="lg" maxW={20} defaultValue={1} min={1}>
              <NumberInputField />
              <NumberInputStepper>
                <NumberIncrementStepper />
                <NumberDecrementStepper />
              </NumberInputStepper>
            </NumberInput>
            <Button
              onClick={onSubmit}
              rounded={"none"}
              w={"auto"}
              mt={8}
              size={"lg"}
              py={"7"}
              bg={useColorModeValue("gray.900", "gray.50")}
              color={useColorModeValue("white", "gray.900")}
              textTransform={"uppercase"}
              _hover={{
                transform: "translateY(2px)",
                boxShadow: "lg",
              }}
            >
              Add to cart
            </Button>
          </HStack>

          <Stack direction="row" alignItems="center" justifyContent={"center"}>
            <MdLocalShipping />
            <Text>2-3 business days delivery</Text>
          </Stack>
        </Stack>
      </SimpleGrid>
    </Container>
  );
};

export default Productsdetail;
