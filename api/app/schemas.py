from pydantic import BaseModel

class HouseInput(BaseModel):
    perch: float
    bedrooms: int
    bathrooms: int
    kitchen_area_sqft: float
    parking_spots: int
    has_garden: int
    has_ac: int
    floors: int
    year_built: int
    district: str
    area: str
    water_supply_Pipe_borne: int
    water_supply_Well: int
    electricity_Three_phase: int