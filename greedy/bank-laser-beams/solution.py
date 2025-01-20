from typing import List

class Solution:
    def numberOfBeams(self, bank: List[str]) -> int: 
        devices_in_prev_row = 0
        total_beams = 0
        for row in bank[::-1]:
            devices_in_row = 0
            for device in row:
                if device == '1':
                    devices_in_row += 1
            total_beams += devices_in_prev_row * devices_in_row
            if devices_in_row > 0:
                devices_in_prev_row = devices_in_row
        
        return total_beams
